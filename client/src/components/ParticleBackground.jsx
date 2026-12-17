import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/motion';

const COLORS = ['241,243,242', '191,197,199', '166,174,170', '120,130,128'];

/** Slow, sparse micro-stars and metallic dust. */
export default function ParticleBackground({ density = 1 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let raf = 0;
    let dots = [];

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(((w * h) / 16000) * density);
      dots = Array.from({ length: Math.min(count, 140) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -(Math.random() * 0.12 + 0.02),
        a: Math.random() * 0.5 + 0.2,
        tw: Math.random() * Math.PI * 2,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        d.tw += 0.012;
        if (d.y < -4) d.y = h + 4;
        if (d.x < -4) d.x = w + 4;
        if (d.x > w + 4) d.x = -4;
        ctx.globalAlpha = d.a * (0.6 + Math.sin(d.tw) * 0.4);
        ctx.fillStyle = `rgb(${d.c})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const ro = new ResizeObserver(() => {
      init();
      if (reduce) draw();
    });
    ro.observe(canvas);
    init();

    if (reduce) draw();
    else {
      const loop = () => {
        if (!document.hidden) draw();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [density]);

  return <canvas ref={ref} className="particle-bg" aria-hidden="true" />;
}
