import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { HeroCanvas } from '@/components/three/HeroCanvas';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SplitText } from '@/components/ui/SplitText';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-fade',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1.05, stagger: 0.12, delay: 0.3, ease: 'power3.out' }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050505] pt-24"
    >
      {/* Subtle Architectural Grid & Studio Vignette */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 48%, rgba(210, 214, 224, 0.11) 0%, rgba(15, 15, 18, 0.4) 42%, rgba(5, 5, 5, 1) 76%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050505] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />

      {/* Central 3D Canvas Layer */}
      <div className="absolute inset-0 z-10">
        <HeroCanvas />
      </div>

      {/* Editorial Framing Overlay (pointer-events-none except buttons) */}
      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pb-10 pt-8 sm:px-8 lg:px-12">
        {/* Top Metadata Row */}
        <div
          ref={metaRef}
          className="hero-fade flex items-center justify-between font-mono text-[10px] tracking-[0.28em] text-ash"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-white/30" />
            <span>EDITION 01 — OMBRE DE FER</span>
          </div>
          <span className="hidden sm:inline">34% EXTRAIT DE PARFUM · 100 ML</span>
        </div>

        {/* Middle Monumental Split Typography */}
        <div className="my-auto grid grid-cols-1 items-end gap-8 py-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="hero-fade mb-3 font-mono text-[10px] tracking-[0.32em] text-silver">
              HAUTE PARFUMERIE · CONCEPT ARCHIVE
            </p>
            <SplitText
              text="LIQUID"
              as="h1"
              triggerOnScroll={false}
              delay={0.15}
              className="font-serif text-5xl font-light leading-[0.92] tracking-[0.06em] text-white sm:text-7xl xl:text-[5.5rem]"
            />
            <SplitText
              text="ARCHITECTURE"
              as="p"
              triggerOnScroll={false}
              delay={0.28}
              className="font-serif text-4xl font-light italic leading-[0.98] tracking-[0.04em] text-silver/90 sm:text-6xl xl:text-[4.5rem]"
            />
          </div>

          <div className="hidden lg:col-span-2 lg:block" />

          <div className="flex flex-col items-start lg:col-span-5 lg:items-end lg:text-right">
            <p className="hero-fade max-w-sm text-xs leading-relaxed tracking-wide text-silver/80 sm:text-sm">
              Sculpted in smoked obsidian crystal, cold titanium-silver, and dark mineral essences.
              An olfactory monument designed to linger in shadow.
            </p>

            <div className="pointer-events-auto hero-fade mt-7 flex flex-wrap items-center gap-4">
              <MagneticButton variant="primary" onClick={() => scrollTo('collection')}>
                <span>EXPLORE THE COLLECTION</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton variant="secondary" onClick={() => scrollTo('showcase')}>
                <span>INSPECT 3D VESSEL</span>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="hero-fade flex items-end justify-between border-t border-white/[0.08] pt-5">
          <div className="font-mono text-[10px] tracking-[0.26em] text-ash">
            <span>MOVE POINTER TO TILT LIGHT</span>
          </div>

          <button
            type="button"
            onClick={() => scrollTo('story')}
            className="pointer-events-auto group inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.28em] text-silver transition-colors hover:text-white"
          >
            <span>SCROLL TO ENTER</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  );
};
