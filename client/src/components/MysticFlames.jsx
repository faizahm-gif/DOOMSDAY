import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/motion';

/** Pre-render a soft radial glow sprite so each particle is a cheap drawImage. */
function makeSprite(inner, mid, outer) {
  const s = document.createElement('canvas');
  s.width = s.height = 64;
  const g = s.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, mid);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return s;
}

/**
 * Green, shimmering mystic flames (Doom's sorcery) drawn on canvas.
 * intensity scales particle count; `rise` scales flame height relative to the canvas.
 */
export default function MysticFlames({ intensity = 1, rise = 1, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduce = prefersReducedMotion();
    const flame = makeSprite('rgba(200,255,225,0.9)', 'rgba(25,168,117,0.55)', 'rgba(8,122,80,0)');
    const ember = makeSprite('rgba(235,255,240,1)', 'rgba(120,255,190,0.6)', 'rgba(25,168,117,0)');
    let w = 0;
    let h = 0;
    let raf = 0;
    let t = 0;
    const particles = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, w * dpr);
      canvas.height = Math.max(1, h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const spawn = () => {
      const isEmber = Math.random() < 0.12;
      // Cluster x around a few "tongues" that drift with time, for a flame silhouette.
      const tongue = Math.floor(Math.random() * 7);
      const base = ((tongue + 0.5) / 7) * w + Math.sin(t * 0.01 + tongue * 1.7) * w * 0.04;
      const x = base + (Math.random() - 0.5) * (w / 7) * 1.1;
      const scale = Math.min(1.6, Math.max(0.6, h / 420)) * rise;
      particles.push({
        x,
        y: h + 10,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(isEmber ? 2.2 + Math.random() * 2.4 : 1.1 + Math.random() * 1.8) * scale,
        life: 0,
        max: isEmber ? 90 + Math.random() * 70 : 34 + Math.random() * 40,
        size: isEmber ? 1.5 + Math.random() * 2.5 : (9 + Math.random() * 16) * scale,
        seed: Math.random() * 100,
        ember: isEmber,
      });
    };

    const step = () => {
      t += 1;
      const target = Math.round((w / 9) * intensity * 0.9);
      for (let i = 0; i < target / 10 + 1 && particles.length < target; i += 1) spawn();

      ctx.clearRect(0, 0, w, h);
      // Smouldering base glow
      const base = ctx.createLinearGradient(0, h, 0, h * 0.55);
      base.addColorStop(0, `rgba(25,168,117,${0.32 * Math.min(1, intensity)})`);
      base.addColorStop(1, 'rgba(25,168,117,0)');
      ctx.fillStyle = base;
      ctx.fillRect(0, h * 0.55, w, h * 0.45);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += 1;
        const k = p.life / p.max;
        if (k >= 1) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx + Math.sin(p.life * 0.09 + p.seed) * (p.ember ? 0.9 : 0.6);
        p.y += p.vy;
        if (p.ember) {
          ctx.globalAlpha = (1 - k) * 0.95;
          ctx.drawImage(ember, p.x - p.size * 2, p.y - p.size * 2, p.size * 4, p.size * 4);
          continue;
        }
        // Tongues: narrow and tall, shrinking as they rise; white-hot core while young.
        const sw = p.size * (1 - k * 0.8);
        const sh = sw * (2.2 + k * 1.6);
        ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, k * 1.4)) * 0.6;
        ctx.drawImage(flame, p.x - sw, p.y - sh, sw * 2, sh * 2);
        if (k < 0.35) {
          ctx.globalAlpha = (0.35 - k) * 1.2;
          ctx.drawImage(ember, p.x - sw * 0.5, p.y - sh * 0.5, sw, sh);
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    if (reduce) {
      // One still frame of flames: simulate, then stop.
      for (let i = 0; i < 90; i += 1) step();
    } else {
      const loop = () => {
        if (!document.hidden) step();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [intensity, rise]);

  return <canvas ref={ref} className={`mystic-flames ${className}`} aria-hidden="true" />;
}
