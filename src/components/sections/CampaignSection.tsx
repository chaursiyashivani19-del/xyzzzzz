import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SplitText } from '@/components/ui/SplitText';

gsap.registerPlugin(ScrollTrigger);

export const CampaignSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const img = bgRef.current;
    if (!el || !img) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.15, yPercent: -5 },
        {
          scale: 1,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.3,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="campaign"
      ref={sectionRef}
      className="relative flex min-h-[86vh] w-full items-center overflow-hidden border-t border-white/[0.08] bg-[#050505] px-5 py-28 sm:px-8 lg:px-12"
    >
      {/* Full-bleed Campaign Photography */}
      <img
        ref={bgRef}
        src="/images/campaign-obsidian.jpg"
        alt="NOCTIVÈRE nocturnal obsidian campaign flacon emerging from wet volcanic stone and silver mist"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70 grayscale contrast-115"
      />

      {/* Editorial Gradients */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505]/92 via-[#050505]/60 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/80" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] tracking-[0.34em] text-silver">
            AUTUMN / WINTER CAMPAIGN · CHAPTER I
          </p>

          <SplitText
            text="BLACK. GRAPHITE. SILVER. GLASS."
            as="h2"
            className="mt-5 font-serif text-4xl font-light leading-[1.03] tracking-[0.04em] text-white sm:text-6xl lg:text-7xl"
          />

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-silver/85 sm:text-base">
            Shot on medium-format monochrome stock in subterranean basalt chambers. A study in how
            fragrance occupies space before a single word is spoken.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/fragrance/ombre-de-fer">
              <MagneticButton variant="primary">
                <span>ENTER NO. 01 DOSSIER</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </Link>
            <Link to="/fragrance/sepulture-dargent">
              <MagneticButton variant="secondary">
                <span>RESERVE 38% EDITION</span>
              </MagneticButton>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
