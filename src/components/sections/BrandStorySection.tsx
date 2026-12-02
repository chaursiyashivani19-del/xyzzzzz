import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from '@/components/ui/SplitText';

gsap.registerPlugin(ScrollTrigger);

const ATELIER_METRICS = [
  { value: '30–38%', label: 'PURE EXTRAIT OIL CONCENTRATION' },
  { value: '90 DAYS', label: 'COLD OBSIDIAN MACERATION' },
  { value: '0% DYE', label: 'UNFILTERED BOTANICAL TINT' },
];

export const BrandStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.story-reveal',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 74%',
            once: true,
          },
        }
      );

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current.querySelector('img'),
          { scale: 1.14 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative border-t border-white/[0.07] bg-[#070709] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Atelier Image */}
          <div className="lg:col-span-5">
            <div
              ref={imageWrapRef}
              className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 bg-[#0d0d10]"
            >
              <img
                src="/images/atelier-story.jpg"
                alt="NOCTIVÈRE Paris brutalist perfumery atelier with dark smoked glass vessels and stainless steel distillation"
                loading="lazy"
                className="h-full w-full object-cover grayscale contrast-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/15 pt-4 font-mono text-[9px] tracking-[0.26em] text-silver">
                <span>ATELIER · PARIS 04</span>
                <span>COLD DISTILLATION</span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-7">
            <p className="story-reveal font-mono text-[10px] tracking-[0.32em] text-ash">
              01 / THE PHILOSOPHY
            </p>
            <SplitText
              text="SCULPTING SHADOW INTO AIR"
              as="h2"
              className="mt-4 font-serif text-4xl font-light leading-[1.06] tracking-[0.04em] text-white sm:text-5xl lg:text-6xl"
            />

            <div className="story-reveal mt-8 space-y-5 text-sm leading-relaxed text-silver/80 sm:text-base">
              <p>
                NOCTIVÈRE rejects the ornamental sweetness of conventional perfumery. Every
                composition begins not with a floral bouquet, but with a raw material tension:
                chilled iron against aged Florentine iris, volcanic ash balanced by crystalline
                bergamot, sacred burnt myrrh suspended in cold suede.
              </p>
              <p>
                Macerated in darkened stoneware amphorae for ninety days and bottled in thick
                hand-finished smoked crystal, each flacon is weighted like a piece of modernist
                sculpture — designed to command space both on stone and on skin.
              </p>
            </div>

            {/* Metrics Bar */}
            <div className="story-reveal mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {ATELIER_METRICS.map((m) => (
                <div key={m.label}>
                  <p className="font-serif text-3xl font-light text-white sm:text-4xl">
                    {m.value}
                  </p>
                  <p className="mt-1.5 font-mono text-[9px] tracking-[0.22em] text-ash">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
