import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SpacecraftConfig } from '../data/spacecraft';

gsap.registerPlugin(ScrollTrigger);

export function useSpacecraftScrollAnimation(
  containerRef: RefObject<HTMLDivElement | null>,
  fleet: SpacecraftConfig[]
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const fleetTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#projects',
          start: 'top 72%',
          end: 'bottom 30%',
          scrub: 0.65
        }
      });

      fleet.forEach((ship) => {
        const el = container.querySelector<HTMLElement>(`[data-ship-id="${ship.id}"]`);
        if (!el) return;

        const half = ship.duration * 0.5;
        fleetTl
          .fromTo(
            el,
            {
              x: ship.from.x,
              y: ship.from.y,
              rotation: ship.from.rotation,
              scale: ship.from.scale,
              opacity: ship.from.opacity,
              force3D: true
            },
            {
              x: ship.mid.x,
              y: ship.mid.y,
              rotation: ship.mid.rotation,
              scale: ship.mid.scale,
              opacity: ship.mid.opacity,
              ease: 'none',
              duration: half,
              force3D: true
            },
            ship.startAt
          )
          .to(
            el,
            {
              x: ship.to.x,
              y: ship.to.y,
              rotation: ship.to.rotation,
              scale: ship.to.scale,
              opacity: ship.to.opacity,
              ease: 'none',
              duration: half,
              force3D: true
            },
            ship.startAt + half
          );
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, [containerRef, fleet]);
}
