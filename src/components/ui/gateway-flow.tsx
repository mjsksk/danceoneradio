import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

// Native canvas adaptation of the supplied Gateway Flow background.
// No embedded login page, remote scripts, fonts, or iframe are needed.
export default function GatewayFlow({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let visible = true;
    let paths: { left: boolean; startY: number; t: number; speed: number }[] = [];
    let ripples: { x: number; y: number; radius: number; life: number }[] = [];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const tokens = getComputedStyle(host);
    const lineColor = tokens.getPropertyValue('--gateway-flow-line').trim();
    const particleColor = tokens.getPropertyValue('--gateway-flow-particle').trim();

    const draw = (step: number) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      ripples.forEach(ripple => {
        ripple.radius += 15 * step;
        ripple.life -= 0.015 * step;
      });
      ripples = ripples.filter(ripple => ripple.life > 0);

      paths.forEach(path => {
        const x0 = path.left ? 0 : width;
        const x1 = path.left ? cx * 0.5 : width - cx * 0.5;
        const x2 = path.left ? cx * 0.8 : width - cx * 0.8;
        ctx.beginPath();
        ctx.moveTo(x0, path.startY);
        ctx.bezierCurveTo(x1, path.startY, x2, cy, cx, cy);
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([1, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        path.t = (path.t + path.speed * step) % 1;
        const t = path.t;
        const u = 1 - t;
        let x = u ** 3 * x0 + 3 * u ** 2 * t * x1 + 3 * u * t ** 2 * x2 + t ** 3 * cx;
        let y = (u ** 3 + 3 * u ** 2 * t) * path.startY + (3 * u * t ** 2 + t ** 3) * cy;
        ripples.forEach(ripple => {
          const dx = x - ripple.x;
          const dy = y - ripple.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 0 && Math.abs(distance - ripple.radius) < 120) {
            const force = (1 - Math.abs(distance - ripple.radius) / 120) * ripple.life * 80;
            x += dx / distance * force;
            y += dy / distance * force;
          }
        });
        ctx.fillStyle = particleColor;
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      });
    };

    const animate = (time: number) => {
      frame = 0;
      if (document.hidden || !visible || motion.matches) return;
      if (time - lastTime >= 1000 / 30) {
        const step = lastTime ? Math.min((time - lastTime) / (1000 / 60), 3) : 1;
        lastTime = time;
        draw(step);
      }
      frame = requestAnimationFrame(animate);
    };
    const updateAnimation = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      if (motion.matches) {
        ripples = [];
        draw(0);
      } else if (!document.hidden && visible) {
        frame = requestAnimationFrame(animate);
      }
    };
    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 640 ? 48 : 80;
      paths = Array.from({ length: count }, (_, i) => ({
        left: i % 2 === 0,
        startY: i / count * height * 1.4 - height * 0.2,
        t: Math.random(),
        speed: 0.0015 + Math.random() * 0.002,
      }));
      draw(0);
    };
    const click = (event: MouseEvent) => {
      if (motion.matches) return;
      const rect = host.getBoundingClientRect();
      ripples = [...ripples.slice(-7), { x: event.clientX - rect.left, y: event.clientY - rect.top, radius: 0, life: 1 }];
    };
    const observer = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      updateAnimation();
    });
    resize();
    observer.observe(host);
    intersection.observe(host);
    host.addEventListener('click', click, { passive: true });
    document.addEventListener('visibilitychange', updateAnimation);
    motion.addEventListener('change', updateAnimation);
    updateAnimation();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      host.removeEventListener('click', click);
      document.removeEventListener('visibilitychange', updateAnimation);
      motion.removeEventListener('change', updateAnimation);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 h-full w-full', className)} />;
}