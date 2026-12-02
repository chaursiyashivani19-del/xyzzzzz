import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Plus, Eye, ArrowUpRight } from 'lucide-react';
import { FRAGRANCES, Fragrance } from '@/data/fragrances';
import { useStore } from '@/context/StoreContext';
import { BottleFallbackCard } from '@/components/three/BottleFallbackCard';
import { SplitText } from '@/components/ui/SplitText';

gsap.registerPlugin(ScrollTrigger);

interface ProductCardProps {
  fragrance: Fragrance;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ fragrance, index }) => {
  const { addToCart, toggleWishlist, isWishlisted, setActiveShowcaseId } = useStore();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const wishlisted = isWishlisted(fragrance.id);
  const defaultSize = fragrance.sizes[1] ?? fragrance.sizes[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const handleInspect3D = () => {
    setActiveShowcaseId(fragrance.id);
    document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <article
      className="collection-card group relative flex flex-col border border-white/10 bg-[#09090b] transition-colors duration-500 hover:border-white/30"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.28s ease-out, border-color 0.4s ease',
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
        <span className="font-mono text-[10px] tracking-[0.28em] text-ash">
          {fragrance.code} · {fragrance.oilPercentage}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleInspect3D}
            className="inline-flex items-center gap-1 border border-white/10 px-2 py-1 font-mono text-[9px] tracking-[0.2em] text-silver transition-colors hover:border-white/40 hover:text-white"
            title="Inspect bottle in 3D studio"
          >
            <Eye className="h-3 w-3" />
            <span>3D</span>
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(fragrance.id)}
            aria-label={
              wishlisted
                ? `Remove ${fragrance.name} from wishlist`
                : `Save ${fragrance.name} to wishlist`
            }
            className={`inline-flex h-7 w-7 items-center justify-center border transition-colors ${
              wishlisted
                ? 'border-white bg-white text-obsidian'
                : 'border-white/15 text-silver hover:border-white/50 hover:text-white'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* 3D Architectural Bottle Stage */}
      <Link
        to={`/fragrance/${fragrance.slug}`}
        data-cursor="DOSSIER"
        className="relative flex h-72 items-center justify-center overflow-hidden bg-gradient-to-b from-[#0d0d11] via-[#08080a] to-[#050507] p-6"
      >
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.09) 0%, transparent 65%)',
          }}
        />
        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-105">
          <BottleFallbackCard fragrance={fragrance} size="sm" />
        </div>
        <span className="absolute bottom-3 right-4 font-mono text-[9px] tracking-[0.24em] text-ash opacity-70">
          0{index + 1} / 04
        </span>
      </Link>

      {/* Details & Actions */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap gap-1.5">
            {fragrance.moodTags.map((tag) => (
              <span
                key={tag}
                className="border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[9px] tracking-[0.18em] text-ash"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link to={`/fragrance/${fragrance.slug}`} className="mt-4 block">
            <h3 className="font-serif text-2xl font-light tracking-wider text-white transition-colors group-hover:text-silver">
              {fragrance.name}
            </h3>
          </Link>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-silver/75">
            {fragrance.tagline}
          </p>
        </div>

        <div className="mt-6 border-t border-white/[0.07] pt-5">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-ash">
                {defaultSize.ml} ML · {fragrance.subtitle}
              </span>
              <p className="mt-0.5 font-serif text-xl text-white">
                ${defaultSize.price}
              </p>
            </div>
            <Link
              to={`/fragrance/${fragrance.slug}`}
              className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.22em] text-silver transition-colors hover:text-white"
            >
              <span>DETAILS</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => addToCart(fragrance.id, defaultSize.ml, 1)}
            className="mt-4 flex w-full items-center justify-center gap-2 border border-white/20 bg-white/[0.04] py-3 font-mono text-[10px] tracking-[0.26em] text-platinum transition-all hover:border-white hover:bg-white hover:text-obsidian"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>ADD TO BAG · ${defaultSize.price}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export const SignatureCollectionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.collection-card',
        { opacity: 0, y: 42 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative border-t border-white/[0.07] bg-[#050505] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.32em] text-ash">
              02 / SIGNATURE COLLECTION
            </p>
            <SplitText
              text="FOUR MONOLITHS"
              as="h2"
              className="mt-3 font-serif text-4xl font-light tracking-[0.04em] text-white sm:text-5xl lg:text-6xl"
            />
          </div>
          <p className="max-w-md text-xs leading-relaxed text-silver/75 sm:text-sm">
            Each edition is housed in a distinct sculptural glass architecture. Select any vessel to
            inspect its 3D geometry or open its full olfactory dossier.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FRAGRANCES.map((fragrance, idx) => (
            <ProductCard key={fragrance.id} fragrance={fragrance} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
