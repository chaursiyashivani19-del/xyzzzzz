import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, input, select, [role="button"]');

      setCursorLabel(cursorEl?.dataset.cursor || null);
      setIsHovering(Boolean(interactive || cursorEl));
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-5 -mt-5 flex h-10 w-10 items-center justify-center transition-[width,height,margin,border-color,background-color] duration-200"
        style={{
          width: cursorLabel ? 76 : isHovering ? 52 : 36,
          height: cursorLabel ? 76 : isHovering ? 52 : 36,
          marginLeft: cursorLabel ? -38 : isHovering ? -26 : -18,
          marginTop: cursorLabel ? -38 : isHovering ? -26 : -18,
          borderRadius: '9999px',
          border: `1px solid ${
            cursorLabel
              ? 'rgba(236, 238, 242, 0.7)'
              : isHovering
              ? 'rgba(200, 203, 210, 0.55)'
              : 'rgba(200, 203, 210, 0.25)'
          }`,
          backgroundColor: cursorLabel ? 'rgba(10, 10, 12, 0.65)' : 'transparent',
          backdropFilter: cursorLabel ? 'blur(6px)' : 'none',
          scale: isPressed ? '0.86' : '1',
        }}
      >
        {cursorLabel && (
          <span className="font-mono text-[9px] tracking-[0.22em] text-platinum">
            {cursorLabel}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-[2px] -mt-[2px] h-1 w-1 rounded-full bg-platinum/90"
      />
    </div>
  );
};
