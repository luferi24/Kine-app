import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { useApp } from '../lib/app';

interface Props {
  /** URL del audio o función que entrega un Blob (archivos compartidos) */
  src?: string;
  load?: () => Promise<Blob>;
  /** clave estable cuando `load` se crea en cada render */
  loadKey?: string;
  events?: [number, number, string][];
  showEvents?: boolean;
  autoPlay?: boolean;
  color?: string;
}

/** Reproductor con línea de tiempo, forma de onda y eventos anotados. */
export function AudioPlayer({ src, load, loadKey, events = [], showEvents = true, autoPlay = false, color }: Props) {
  const { t } = useApp();
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [url, setUrl] = useState<string | undefined>();
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [err, setErr] = useState<string | null>(null);
  const loadRef = useRef(load);
  loadRef.current = load;
  const loadDep = loadKey ?? load;

  // Resolver la URL (directa o desde Blob)
  useEffect(() => {
    let revoke: string | undefined;
    let alive = true;
    setErr(null);
    setPlaying(false);
    setTime(0);
    // Se carga como Blob: así Safari (iPhone) reproduce también sin conexión desde la caché.
    const getter = loadRef.current ?? (src ? () => fetch(src).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.blob(); }) : null);
    if (getter) {
      setUrl(undefined);
      getter()
        .then((b) => {
          if (!alive) return;
          revoke = URL.createObjectURL(b);
          setUrl(revoke);
        })
        .catch((e) => alive && setErr(String(e.message || e)));
    }
    return () => {
      alive = false;
      if (revoke) URL.revokeObjectURL(revoke);
    };
  }, [src, loadDep]);

  // Forma de onda
  useEffect(() => {
    if (!url || !canvasRef.current) return;
    let alive = true;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    fetch(url)
      .then((r) => r.arrayBuffer())
      .then((buf) => {
        const ctx = new AC();
        return ctx.decodeAudioData(buf).finally(() => ctx.close());
      })
      .then((ab) => {
        const c = canvasRef.current;
        if (!alive || !c) return;
        const w = (c.width = c.clientWidth * devicePixelRatio);
        const h = (c.height = c.clientHeight * devicePixelRatio);
        const g = c.getContext('2d')!;
        const data = ab.getChannelData(0);
        const step = Math.max(1, Math.floor(data.length / w));
        const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#22e4ff';
        g.fillStyle = accent;
        let max = 0;
        for (let i = 0; i < data.length; i += 16) max = Math.max(max, Math.abs(data[i]));
        max = max || 1;
        for (let x = 0; x < w; x++) {
          let peak = 0;
          for (let j = 0; j < step; j += 4) peak = Math.max(peak, Math.abs(data[x * step + j] || 0));
          const bar = (peak / max) * h * 0.9;
          g.globalAlpha = 0.55;
          g.fillRect(x, (h - bar) / 2, 1, Math.max(1, bar));
        }
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [url]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    let raf = 0;
    const tick = () => {
      setTime(a.currentTime);
      raf = requestAnimationFrame(tick);
    };
    const onPlay = () => {
      setPlaying(true);
      raf = requestAnimationFrame(tick);
    };
    const onPause = () => {
      setPlaying(false);
      cancelAnimationFrame(raf);
      setTime(a.currentTime);
    };
    const onMeta = () => setDur(a.duration || 0);
    a.addEventListener('play', onPlay);
    a.addEventListener('pause', onPause);
    a.addEventListener('ended', onPause);
    a.addEventListener('loadedmetadata', onMeta);
    return () => {
      cancelAnimationFrame(raf);
      a.removeEventListener('play', onPlay);
      a.removeEventListener('pause', onPause);
      a.removeEventListener('ended', onPause);
      a.removeEventListener('loadedmetadata', onMeta);
    };
  }, [url]);

  useEffect(() => {
    if (autoPlay && url) audioRef.current?.play().catch(() => undefined);
  }, [url, autoPlay]);

  // Detener al desmontar
  useEffect(() => () => audioRef.current?.pause(), []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      document.querySelectorAll('audio').forEach((o) => o !== a && o.pause());
      a.play().catch((e) => setErr(String(e.message || e)));
    } else a.pause();
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const a = audioRef.current;
    if (!a || !dur) return;
    const r = e.currentTarget.getBoundingClientRect();
    a.currentTime = ((e.clientX - r.left) / r.width) * dur;
    setTime(a.currentTime);
  };

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  return (
    <div>
      <div className="player">
        <button className={'playbtn' + (playing ? ' playing' : '')} onClick={toggle} disabled={!url} aria-label={playing ? t('pause') : t('play')}>
          <Icon name={playing ? 'pause' : 'play'} fill size={22} />
        </button>
        <div className="grow">
          <div className="timeline" onClick={seek} style={color ? { ['--c' as string]: color } : undefined}>
            <canvas ref={canvasRef} />
            {showEvents && dur > 0 &&
              events.map(([s, e], i) => (
                <div key={i} className="ev" style={{ left: `${(s / dur) * 100}%`, width: `${((e - s) / dur) * 100}%` }} />
              ))}
            {dur > 0 && <div className="prog" style={{ width: `${(time / dur) * 100}%` }} />}
          </div>
          <div className="row between tiny muted" style={{ marginTop: 4 }}>
            <span>{fmt(time)}</span>
            <span>{url ? fmt(dur) : t('loading')}</span>
          </div>
        </div>
      </div>
      {err && <p className="small" style={{ color: 'var(--danger)', marginTop: 6 }}>{t('error')}: {err}</p>}
      {url && <audio ref={audioRef} src={url} preload="metadata" />}
    </div>
  );
}
