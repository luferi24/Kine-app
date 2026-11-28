import { useEffect, useRef, useState } from 'react';
import { useApp } from '../lib/app';

/** Visor de PDF con pdf.js (funciona sin internet una vez guardado el archivo). */
export function PdfViewer({ blob }: { blob: Blob }) {
  const { t } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState(0);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const host = ref.current!;
    host.innerHTML = '';
    (async () => {
      try {
        const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
        const worker = (await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')).default;
        pdfjs.GlobalWorkerOptions.workerSrc = worker;
        const doc = await pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise;
        if (cancelled) return;
        setPages(doc.numPages);
        const width = host.clientWidth || 600;
        for (let i = 1; i <= doc.numPages && !cancelled; i++) {
          const page = await doc.getPage(i);
          const v1 = page.getViewport({ scale: 1 });
          const scale = (width / v1.width) * Math.min(devicePixelRatio, 2);
          const vp = page.getViewport({ scale });
          const c = document.createElement('canvas');
          c.width = vp.width;
          c.height = vp.height;
          c.setAttribute('aria-label', `${t('pdfPage')} ${i}`);
          host.appendChild(c);
          await page.render({ canvasContext: c.getContext('2d')!, viewport: vp }).promise;
        }
      } catch (e) {
        if (!cancelled) setErr(String((e as Error).message || e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [blob]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div>
      {pages > 0 && <p className="tiny muted">{pages} {t('pdfPage').toLowerCase()}s</p>}
      {err && <p style={{ color: 'var(--danger)' }}>{t('error')}: {err}</p>}
      <div className="pdf-pages" ref={ref} />
    </div>
  );
}
