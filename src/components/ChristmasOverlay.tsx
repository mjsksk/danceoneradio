import { useEffect, useRef, useState } from 'react';
import { CHRISTMAS_THEME_END, isChristmasThemeActive } from '@/utils/christmasTheme';

function FestiveScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!host || !canvas || !ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previous = 0;
    let width = 0;
    let height = 0;
    let flakes: { x: number; y: number; radius: number; speed: number; phase: number }[] = [];
    const snow = getComputedStyle(host).getPropertyValue('--christmas-snow').trim();
    const paint = (step: number) => {
      ctx.clearRect(0, 0, width, height);
      if (motion.matches) return;
      flakes.forEach(flake => {
        flake.y += flake.speed * step;
        if (flake.y > height + 8) flake.y = -8;
        const x = flake.x + Math.sin(flake.y / 100 + flake.phase) * 18;
        // Keep the central listening area visually quiet.
        ctx.globalAlpha = x > width * .22 && x < width * .78 ? .2 : .65;
        ctx.fillStyle = `hsl(${snow})`;
        ctx.beginPath();
        ctx.arc(x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };
    const tick = (time: number) => {
      frame = 0;
      if (document.hidden || motion.matches) return;
      if (!previous || time - previous >= 1000 / 30) {
        paint(previous ? Math.min((time - previous) / 1000, .1) : 0);
        previous = time;
      }
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      host.dataset.motion = motion.matches ? 'reduced' : document.hidden ? 'paused' : 'running';
      if (motion.matches) paint(0);
      if (!document.hidden && !motion.matches) frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      width = host.clientWidth;
      height = host.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: width < 640 ? 32 : 70 }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        radius: .8 + Math.random() * 1.8, speed: 14 + Math.random() * 24,
        phase: Math.random() * Math.PI * 2,
      }));
      paint(0);
    };
    const observer = new ResizeObserver(resize);
    resize();
    observer.observe(host);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return (
    <div ref={hostRef} className="christmas-overlay" aria-hidden="true" data-testid="christmas-overlay">
      <canvas ref={canvasRef} className="christmas-snow" />
      <svg className="christmas-lights" viewBox="0 0 1440 180" preserveAspectRatio="none">
        <path className="christmas-wire" d="M-20 24 Q180 145 360 38 Q540 145 720 38 Q900 145 1080 38 Q1260 145 1460 24" />
        {Array.from({ length: 27 }, (_, i) => {
          const x = i * 55;
          const local = (x % 360) / 360;
          const y = 38 + 200 * local * (1 - local);
          return <g key={i} className={`christmas-bulb christmas-tone-${i % 3}`} style={{ animationDelay: `${i * -.37}s` }}>
            <path d={`M${x} ${y} v12`} className="christmas-wire" />
            <ellipse cx={x} cy={y + 19} rx="4" ry="7" fill="currentColor" />
          </g>;
        })}
      </svg>
      {['left', 'right'].map(side => <svg key={side} className={`christmas-corner christmas-corner-${side}`} viewBox="0 0 200 420">
        <g className="christmas-evergreen" fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M0 20 Q75 35 128 100 M0 30 Q40 125 32 220" strokeWidth="4" />
          {Array.from({ length: 12 }, (_, i) => <g key={i} strokeWidth="2">
            <path d={`M${i * 9} ${22 + i * 6} l-7 -20 m7 20 l18 -3`} />
            <path d={`M${10 + i * 2} ${40 + i * 14} l-18 -12 m18 12 l18 -13`} />
          </g>)}
        </g>
        <g className="christmas-ornament christmas-tone-0">
          <path className="christmas-wire" d="M64 51 V170" />
          <rect x="57" y="168" width="14" height="9" rx="2" fill="currentColor" />
          <circle cx="64" cy="199" r="24" fill="currentColor" fillOpacity=".18" stroke="currentColor" />
          <path d="M44 193 Q64 212 84 193 M50 183 Q55 179 60 179" fill="none" stroke="currentColor" />
        </g>
        <g className="christmas-ornament christmas-tone-1">
          <path className="christmas-wire" d="M108 82 V269" />
          <path d="M108 269 l6 14 15 2 -11 10 3 15 -13 -8 -13 8 3 -15 -11 -10 15 -2Z" fill="currentColor" fillOpacity=".2" stroke="currentColor" />
        </g>
        <g className="christmas-ornament christmas-tone-2">
          <path className="christmas-wire" d="M27 135 V315" />
          <rect x="22" y="314" width="10" height="6" rx="1" fill="currentColor" />
          <circle cx="27" cy="337" r="18" fill="currentColor" fillOpacity=".12" stroke="currentColor" />
        </g>
      </svg>)}
    </div>
  );
}

export default function ChristmasOverlay() {
  const [active, setActive] = useState(() => isChristmasThemeActive());
  useEffect(() => {
    if (!active) return;
    let timer: ReturnType<typeof setTimeout>;
    const check = () => {
      clearTimeout(timer);
      const remaining = CHRISTMAS_THEME_END - Date.now();
      if (remaining <= 0) setActive(false);
      else timer = setTimeout(check, Math.min(remaining, 60_000));
    };
    check();
    document.addEventListener('visibilitychange', check);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, [active]);
  return active ? <FestiveScene /> : null;
}
