/**
 * GoKine — servidor de la biblioteca compartida (Google Apps Script).
 *
 * Guarda los archivos en una carpeta de TU Google Drive y mantiene un índice JSON.
 * Instrucciones completas en apps-script/README.md
 *
 * 1) Cambia estos dos códigos antes de publicar (no los compartas públicamente):
 */
const UPLOAD_CODE = 'cambia-este-codigo';      // lo entregas a quien quieras que pueda SUBIR
const ADMIN_CODE  = 'cambia-codigo-admin';      // solo para ti: permite ELIMINAR cualquier archivo

/** Tamaño máximo por archivo (bytes). Apps Script admite ~50 MB por petición. */
const MAX_BYTES = 25 * 1024 * 1024;

const FOLDER_NAME = 'GoKine - Biblioteca';
const INDEX_NAME = 'gokine-index.json';
const SECTIONS = ['materia', 'ejercicios', 'modelos', 'ruidos'];
const AREAS = ['cardio', 'neuro', 'msk', 'pedia', 'geria', 'deport', 'pelvic', 'uci', 'vestib'];

/** Ejecuta esta función UNA vez desde el editor para crear la carpeta y autorizar permisos. */
function setup() {
  const folder = getFolder_();
  getIndexFile_(folder);
  Logger.log('Carpeta lista: ' + folder.getUrl());
}

function getFolder_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('FOLDER_ID');
  if (id) {
    try { return DriveApp.getFolderById(id); } catch (e) { /* se recrea */ }
  }
  const folder = DriveApp.createFolder(FOLDER_NAME);
  folder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  props.setProperty('FOLDER_ID', folder.getId());
  return folder;
}

function getIndexFile_(folder) {
  const it = folder.getFilesByName(INDEX_NAME);
  if (it.hasNext()) return it.next();
  return folder.createFile(INDEX_NAME, '[]', 'application/json');
}

function readIndex_() {
  const f = getIndexFile_(getFolder_());
  try { return JSON.parse(f.getBlob().getDataAsString() || '[]'); } catch (e) { return []; }
}

function writeIndex_(items) {
  getIndexFile_(getFolder_()).setContent(JSON.stringify(items));
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function sha256_(s) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(s));
  return bytes.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}

function clip_(v, n) {
  return v == null ? '' : String(v).slice(0, n);
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  try {
    if (p.action === 'list') {
      const items = readIndex_().map(function (it) { const c = Object.assign({}, it); delete c.ownerHash; return c; });
      return json_({ ok: true, items: items });
    }
    if (p.action === 'file') {
      const item = readIndex_().filter(function (it) { return it.fileId === p.id; })[0];
      if (!item) return json_({ ok: false, error: 'not_found' });
      const blob = DriveApp.getFileById(item.fileId).getBlob();
      return json_({ ok: true, mime: blob.getContentType(), name: item.fileName, data: Utilities.base64Encode(blob.getBytes()) });
    }
    return json_({ ok: true, app: 'GoKine', version: 1 });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad_json' }); }
  const lock = LockService.getScriptLock();
  try {
    if (body.action === 'check') {
      const role = body.code === ADMIN_CODE ? 'admin' : body.code === UPLOAD_CODE ? 'uploader' : null;
      return json_({ ok: !!role, role: role });
    }

    if (body.action === 'upload') {
      if (body.code !== UPLOAD_CODE && body.code !== ADMIN_CODE) return json_({ ok: false, error: 'bad_code' });
      const m = body.meta || {};
      if (SECTIONS.indexOf(m.section) < 0 || AREAS.indexOf(m.area) < 0) return json_({ ok: false, error: 'bad_meta' });
      if (!clip_(m.title, 200)) return json_({ ok: false, error: 'no_title' });

      const item = {
        id: Utilities.getUuid(),
        section: m.section,
        area: m.area,
        title: clip_(m.title, 200),
        description: clip_(m.description, 4000),
        source: clip_(m.source, 500),
        author: clip_(m.author, 80),
        link: /^https?:\/\//.test(m.link || '') ? clip_(m.link, 500) : '',
        extra: m.extra && typeof m.extra === 'object' ? JSON.parse(clip_(JSON.stringify(m.extra), 20000)) : {},
        createdAt: new Date().toISOString(),
        ownerHash: body.ownerToken ? sha256_(body.ownerToken) : ''
      };

      if (body.file && body.file.data) {
        const bytes = Utilities.base64Decode(body.file.data);
        if (bytes.length > MAX_BYTES) return json_({ ok: false, error: 'too_big' });
        const name = clip_(body.file.name, 200) || 'archivo';
        const blob = Utilities.newBlob(bytes, clip_(body.file.mime, 100) || 'application/octet-stream', name);
        const file = getFolder_().createFile(blob);
        try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (err) { /* políticas del dominio */ }
        item.fileId = file.getId();
        item.fileName = name;
        item.mime = blob.getContentType();
        item.size = bytes.length;
      } else if (!item.link && item.section !== 'ejercicios') {
        return json_({ ok: false, error: 'no_file' });
      }

      lock.waitLock(20000);
      const items = readIndex_();
      items.unshift(item);
      writeIndex_(items);
      const out = Object.assign({}, item); delete out.ownerHash;
      return json_({ ok: true, item: out });
    }

    if (body.action === 'delete') {
      lock.waitLock(20000);
      const items = readIndex_();
      const idx = items.findIndex(function (it) { return it.id === body.id; });
      if (idx < 0) return json_({ ok: false, error: 'not_found' });
      const it = items[idx];
      const isAdmin = body.code === ADMIN_CODE;
      const isOwner = body.ownerToken && it.ownerHash && sha256_(body.ownerToken) === it.ownerHash;
      if (!isAdmin && !isOwner) return json_({ ok: false, error: 'forbidden' });
      if (it.fileId) { try { DriveApp.getFileById(it.fileId).setTrashed(true); } catch (err) { /* ya no existe */ } }
      items.splice(idx, 1);
      writeIndex_(items);
      return json_({ ok: true });
    }

    return json_({ ok: false, error: 'unknown_action' });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e2) { /* */ }
  }
}
