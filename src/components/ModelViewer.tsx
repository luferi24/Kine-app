import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { BUILDERS } from '../three/builders';
import { Icon } from './Icon';
import { useApp } from '../lib/app';

export interface ViewerPart { id: string; name: string; desc: string }

interface Props {
  builder?: string;
  /** Archivo .glb/.gltf (subido) */
  loadBlob?: () => Promise<Blob>;
  parts: ViewerPart[];
  selected: string | null;
  onSelect: (id: string | null) => void;
  /** Se llama con los nombres de malla detectados (modelos subidos) */
  onPartsDetected?: (ids: string[]) => void;
}

export function ModelViewer({ builder, loadBlob, parts, selected, onSelect, onPartsDetected }: Props) {
  const { t } = useApp();
  const hostRef = useRef<HTMLDivElement>(null);
  const api = useRef<{
    reset: () => void;
    setExplode: (k: number) => void;
    setAuto: (on: boolean) => void;
    highlight: (id: string | null) => void;
  } | null>(null);
  const [explode, setExplode] = useState(0);
  const [auto, setAuto] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;

  useEffect(() => {
    const host = hostRef.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 1000);
    scene.add(new THREE.HemisphereLight(0xdff6ff, 0x1a2340, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x22e4ff, 1.2);
    rim.position.set(-4, 2, -4);
    scene.add(rim);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.autoRotateSpeed = 1.6;

    const root = new THREE.Group();
    scene.add(root);

    // Anillo-base holográfico
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1, 1.03, 96),
      new THREE.MeshBasicMaterial({ color: 0x22e4ff, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    scene.add(ring);

    let meshes: THREE.Mesh[] = [];
    const base = new Map<THREE.Object3D, { pos: THREE.Vector3; dir: THREE.Vector3 }>();
    const homeCam = { pos: new THREE.Vector3(), target: new THREE.Vector3() };

    const setup = (obj: THREE.Object3D, explodeRoot: THREE.Object3D = obj) => {
      root.add(obj);
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      obj.position.sub(center);
      const radius = Math.max(size.x, size.y, size.z) / 2 || 1;
      ring.scale.setScalar(radius * 1.1);
      ring.position.y = -size.y / 2 - radius * 0.05;
      const aspect = host.clientWidth / Math.max(1, host.clientHeight) || 1;
      const vfov = (camera.fov * Math.PI) / 180;
      const hfov = 2 * Math.atan(Math.tan(vfov / 2) * aspect);
      const dist = (radius / Math.sin(Math.min(vfov, hfov) / 2)) * 1.0;
      homeCam.pos.set(dist * 0.5, radius * 0.3, dist * 0.87);
      homeCam.target.set(0, 0, 0);
      camera.near = dist / 100;
      camera.far = dist * 20;
      camera.updateProjectionMatrix();
      camera.position.copy(homeCam.pos);
      controls.target.copy(homeCam.target);
      controls.minDistance = radius * 0.4;
      controls.maxDistance = dist * 4;

      meshes = [];
      obj.traverse((o) => {
        if ((o as THREE.Mesh).isMesh) {
          const m = o as THREE.Mesh;
          if (!m.userData.partId) m.userData.partId = m.name || m.parent?.name || 'parte';
          // clonar material para resaltar individualmente
          const mm = (Array.isArray(m.material) ? m.material[0] : m.material).clone() as THREE.MeshStandardMaterial;
          m.material = mm;
          m.userData.baseOpacity = mm.opacity;
          m.userData.baseTransparent = mm.transparent;
          m.userData.baseEmissive = mm.emissive ? mm.emissive.clone() : null;
          meshes.push(m);
        }
      });
      // Explosión: mover cada hijo directo en la dirección desde el centro
      const c0 = new THREE.Box3().setFromObject(obj).getCenter(new THREE.Vector3());
      explodeRoot.children.forEach((ch) => {
        const cc = new THREE.Box3().setFromObject(ch).getCenter(new THREE.Vector3());
        const dir = cc.sub(c0);
        if (dir.lengthSq() < 1e-6) dir.set(0, 0, 0);
        base.set(ch, { pos: ch.position.clone(), dir: dir.multiplyScalar(0.9) });
      });
      onPartsDetected?.(Array.from(new Set(meshes.map((m) => String(m.userData.partId)))));
    };

    let disposed = false;
    if (builder && BUILDERS[builder]) {
      setup(BUILDERS[builder]());
    } else if (loadBlob) {
      setLoading(true);
      loadBlob()
        .then((b) => b.arrayBuffer())
        .then(
          (buf) =>
            new Promise<THREE.Object3D>((res, rej) => {
              new GLTFLoader().parse(buf, '', (g) => res(g.scene), rej);
            })
        )
        .then((obj) => {
          if (disposed) return;
          const wrap = new THREE.Group();
          wrap.add(obj);
          // si el modelo tiene contenedores de un solo hijo, separar desde el primer nivel con varias piezas
          let src: THREE.Object3D = obj;
          while (src.children.length === 1 && !(src.children[0] as THREE.Mesh).isMesh) src = src.children[0];
          setup(wrap, src);
          setLoading(false);
        })
        .catch((e) => {
          setLoading(false);
          setErr(String(e?.message || e));
        });
    }

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    // Selección: tocar sin arrastrar
    const ray = new THREE.Raycaster();
    let down: { x: number; y: number } | null = null;
    const el = renderer.domElement;
    const onDown = (e: PointerEvent) => (down = { x: e.clientX, y: e.clientY });
    const onUp = (e: PointerEvent) => {
      if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
      const r = el.getBoundingClientRect();
      const v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(v, camera);
      const hit = ray.intersectObjects(meshes, false)[0];
      selectRef.current(hit ? String(hit.object.userData.partId) : null);
    };
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointerup', onUp);

    let raf = 0;
    let tms = 0;
    let current: string | null = null;
    const loop = (ms: number) => {
      tms = ms;
      controls.update();
      if (current) {
        const pulse = 0.35 + 0.2 * Math.sin(tms / 220);
        meshes.forEach((m) => {
          if (m.userData.partId === current) {
            const mt = m.material as THREE.MeshStandardMaterial;
            mt.emissive?.setRGB(0.13 * pulse * 4, 0.89 * pulse, 1 * pulse);
          }
        });
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    api.current = {
      reset: () => {
        camera.position.copy(homeCam.pos);
        controls.target.copy(homeCam.target);
      },
      setExplode: (k) => base.forEach((b, o) => o.position.copy(b.pos).addScaledVector(b.dir, k)),
      setAuto: (on) => {
        controls.autoRotate = on;
      },
      highlight: (id) => {
        current = id;
        meshes.forEach((m) => {
          const mt = m.material as THREE.MeshStandardMaterial;
          if (mt.emissive && m.userData.baseEmissive) mt.emissive.copy(m.userData.baseEmissive);
          const dim = !!id && m.userData.partId !== id;
          mt.transparent = dim || m.userData.baseTransparent;
          mt.opacity = dim ? 0.28 : m.userData.baseOpacity;
          mt.depthWrite = !dim;
          mt.needsUpdate = true;
        });
      }
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointerup', onUp);
      controls.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) {
          m.geometry.dispose();
          (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x.dispose());
        }
      });
      renderer.dispose();
      el.remove();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [builder, loadBlob]);

  useEffect(() => {
    api.current?.highlight(selected);
  }, [selected, loading]);
  useEffect(() => {
    api.current?.setExplode(explode);
  }, [explode]);
  useEffect(() => {
    api.current?.setAuto(auto);
  }, [auto]);

  const part = parts.find((p) => p.id === selected);

  return (
    <div className="viewer" ref={hostRef}>
      <div className="scan" />
      {selected && (
        <div className="label">
          <b>{part?.name ?? selected}</b>
          {part?.desc && <span>{part.desc}</span>}
        </div>
      )}
      {!selected && !loading && !err && (
        <div className="label" style={{ borderColor: 'var(--border)', right: 'auto' }}>
          <span className="muted small">{t('tapPart')}</span>
        </div>
      )}
      {loading && <div className="label">{t('loading')}</div>}
      {err && <div className="label" style={{ color: 'var(--danger)' }}>{t('error')}: {err}</div>}
      <div className="hud">
        <button className="iconbtn" onClick={() => api.current?.reset()} aria-label={t('resetView')} title={t('resetView')}>
          <Icon name="refresh" />
        </button>
        <button className={'iconbtn' + (auto ? ' on' : '')} onClick={() => setAuto((a) => !a)} aria-label={t('autoRotate')} title={t('autoRotate')}>
          <Icon name="rotate" />
        </button>
        <label className="card row nowrap grow" style={{ padding: '6px 12px', gap: 10 }}>
          <Icon name="explode" size={18} />
          <span className="tiny muted">{t('explode')}</span>
          <input className="grow" type="range" min={0} max={1.2} step={0.01} value={explode} onChange={(e) => setExplode(+e.target.value)} />
        </label>
      </div>
    </div>
  );
}
