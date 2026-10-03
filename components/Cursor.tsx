'use client';

import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, [role="button"], [data-cursor="grow"], input, textarea, select, label';
const GROW_SCALE = 4.4;

/**
 * Punto rojo que sigue al ratón y crece sobre elementos interactivos.
 * Solo se activa con ratón (pointer: fine). Con prefers-reduced-motion sigue al
 * puntero sin inercia ni animación de escala.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!fine.matches || !dotRef.current) return;

    const dot = dotRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let x = targetX;
    let y = targetY;
    let targetScale = 1;
    let scale = 1;
    let frame = 0;
    let visible = false;

    const render = () => {
      const follow = reduce ? 1 : 0.28;
      const grow = reduce ? 1 : 0.22;
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      scale += (targetScale - scale) * grow;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;

      const settled =
        Math.abs(targetX - x) < 0.1 && Math.abs(targetY - y) < 0.1 && Math.abs(targetScale - scale) < 0.01;
      frame = settled ? 0 : requestAnimationFrame(render);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        x = targetX;
        y = targetY;
        dot.style.opacity = '1';
      }
      const target = event.target instanceof Element ? event.target : null;
      const interactive = Boolean(target?.closest(INTERACTIVE));
      targetScale = interactive ? GROW_SCALE : 1;
      dot.dataset.grown = interactive ? 'true' : 'false';
      wake();
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      root.removeEventListener('mouseleave', onLeave);
      root.classList.remove('has-custom-cursor');
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      data-grown="false"
      className="pointer-events-none fixed left-0 top-0 z-[100] size-2.5 rounded-full bg-accent opacity-0 transition-opacity duration-200 will-change-transform data-[grown=true]:mix-blend-multiply"
    />
  );
}
