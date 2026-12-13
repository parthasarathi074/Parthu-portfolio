import { useEffect, useRef } from 'react';
import { SPACECRAFT_FLEET } from '../data/spacecraft';
import { useSpacecraftScrollAnimation } from '../hooks/useSpacecraftScrollAnimation';
import { SpacecraftSprite } from './SpacecraftSprite';

export function SpacecraftBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fleetRef = useRef<HTMLDivElement | null>(null);

  useSpacecraftScrollAnimation(fleetRef, SPACECRAFT_FLEET);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let cw = window.innerWidth;
    let ch = window.innerHeight;

    interface Star {
      x: number;
      y: number;
      r: number;
      speed: number;
      phase: number;
      baseAlpha: number;
    }

    let stars: Star[] = [];

    const resize = () => {
      cw = window.innerWidth;
      ch = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = cw < 768 ? 90 : 210;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: Math.random() * 1.45 + 0.35,
        speed: Math.random() * 0.14 + 0.03,
        phase: Math.random() * Math.PI * 2,
        baseAlpha: Math.random() * 0.55 + 0.2
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    const startTs = performance.now();
    const render = (nowTs: number) => {
      const t = (nowTs - startTs) * 0.001;
      ctx.clearRect(0, 0, cw, ch);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.x -= s.speed;
          if (s.x < -2) s.x = cw + 2;
        }
        const twinkle = prefersReducedMotion ? 1 : 0.7 + 0.3 * Math.sin(t * 2.1 + s.phase);
        ctx.fillStyle = `rgba(255,255,255,${Math.min(0.95, s.baseAlpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block z-10 pointer-events-none"
      />
      <div
        ref={fleetRef}
        className="absolute inset-0 z-11 pointer-events-none overflow-hidden"
      >
        {SPACECRAFT_FLEET.map((ship) => (
          <SpacecraftSprite key={ship.id} ship={ship} />
        ))}
      </div>
    </>
  );
}
