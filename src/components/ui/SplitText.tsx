import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  as: Tag = 'h2',
  delay = 0,
  stagger = 0.024,
  triggerOnScroll = true,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const chars = el.querySelectorAll('.char-inner');
    if (!chars.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          delay,
          stagger,
          ease: 'power4.out',
          scrollTrigger: triggerOnScroll
            ? {
                trigger: el,
                start: 'top 86%',
                once: true,
              }
            : undefined,
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text, delay, stagger, triggerOnScroll]);

  const words = text.split(' ');

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap">
          {word.split('').map((char, cIdx) => (
            <span key={cIdx} className="char-mask" aria-hidden="true">
              <span className="char-inner">{char}</span>
            </span>
          ))}
          {wIdx < words.length - 1 && (
            <span className="inline-block w-[0.28em]" aria-hidden="true">
              &nbsp;
            </span>
          )}
        </span>
      ))}
    </Tag>
  );
};
