import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCw, Heart, Plus, Minus, ArrowUpRight, Layers } from 'lucide-react';
import { FRAGRANCES } from '@/data/fragrances';
import { useStore } from '@/context/StoreContext';
import { CameraPreset, ProductShowcaseCanvas } from '@/components/three/ProductShowcaseCanvas';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SplitText } from '@/components/ui/SplitText';

const PRESETS: { id: CameraPreset; label: string }[] = [
  { id: 'front', label: 'FRONT' },
  { id: 'profile', label: 'PROFILE' },
  { id: 'atomizer', label: 'ATOMIZER' },
  { id: 'base', label: 'CRYSTAL BASE' },
];

export const ImmersiveShowcaseSection: React.FC = () => {
  const {
    activeShowcaseId,
    setActiveShowcaseId,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const fragrance = FRAGRANCES.find((f) => f.id === activeShowcaseId) ?? FRAGRANCES[0];
  const [selectedSizeMl, setSelectedSizeMl] = useState<number>(100);
  const [quantity, setQuantity] = useState(1);
  const [preset, setPreset] = useState<CameraPreset>('front');
  const [capOpen, setCapOpen] = useState(false);

  useEffect(() => {
    setQuantity(1);
  }, [fragrance.id]);

  const sizeObj =
    fragrance.sizes.find((s) => s.ml === selectedSizeMl) ?? fragrance.sizes[0];
  const wishlisted = isWishlisted(fragrance.id);

  const handleSelectPreset = (p: CameraPreset) => {
    setPreset(p);
    if (p === 'atomizer') setCapOpen(true);
  };

  return (
    <section
      id="showcase"
      className="relative border-t border-white/[0.07] bg-[#050505] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.32em] text-ash">
              04 / IMMERSIVE 3D VESSEL STUDIO
            </p>
            <SplitText
              text="INTERACTIVE OBJECT STUDY"
              as="h2"
              className="mt-3 font-serif text-4xl font-light tracking-[0.04em] text-white sm:text-5xl lg:text-6xl"
            />
          </div>

          {/* Fragrance Switcher Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select 3D Fragrance Vessel">
            {FRAGRANCES.map((item) => {
              const active = item.id === fragrance.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveShowcaseId(item.id)}
                  className={`border px-3.5 py-2 font-mono text-[10px] tracking-[0.22em] transition-all ${
                    active
                      ? 'border-white bg-white text-obsidian'
                      : 'border-white/15 bg-white/[0.02] text-silver hover:border-white/40 hover:text-white'
                  }`}
                >
                  {item.code}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Interactive 3D Viewport */}
          <div className="relative flex flex-col border border-white/10 bg-[#08080b] lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5 font-mono text-[9px] tracking-[0.24em] text-ash">
              <span className="inline-flex items-center gap-2">
                <RotateCw className="h-3 w-3 text-silver" />
                DRAG TO ORBIT 360°
              </span>
              <span>SILHOUETTE: {fragrance.silhouette.toUpperCase()}</span>
            </div>

            <div className="relative h-[430px] w-full sm:h-[540px]">
              <ProductShowcaseCanvas
                fragrance={fragrance}
                preset={preset}
                capOpen={capOpen}
                autoRotate={!capOpen}
              />
            </div>

            {/* Viewport Camera & Cap Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] bg-[#060608] px-5 py-3.5">
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectPreset(p.id)}
                    className={`border px-2.5 py-1.5 font-mono text-[9px] tracking-[0.2em] transition-colors ${
                      preset === p.id
                        ? 'border-white/60 bg-white/10 text-white'
                        : 'border-white/10 text-ash hover:border-white/30 hover:text-silver'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setCapOpen((prev) => !prev)}
                className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[9px] tracking-[0.22em] transition-colors ${
                  capOpen
                    ? 'border-white bg-white text-obsidian'
                    : 'border-white/20 text-silver hover:border-white/50 hover:text-white'
                }`}
              >
                <Layers className="h-3 w-3" />
                <span>{capOpen ? 'SEAL CAP' : 'LIFT CAP'}</span>
              </button>
            </div>
          </div>

          {/* Right: Acquisition Panel */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#09090c] p-7 sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.28em] text-ash">
                  {fragrance.code} · {fragrance.batchCode}
                </span>
                <button
                  type="button"
                  onClick={() => toggleWishlist(fragrance.id)}
                  aria-label="Toggle wishlist"
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[9px] tracking-[0.2em] transition-colors ${
                    wishlisted
                      ? 'border-white bg-white text-obsidian'
                      : 'border-white/15 text-silver hover:border-white/40'
                  }`}
                >
                  <Heart className={`h-3 w-3 ${wishlisted ? 'fill-current' : ''}`} />
                  <span>{wishlisted ? 'SAVED' : 'WISHLIST'}</span>
                </button>
              </div>

              <h3 className="mt-4 font-serif text-4xl font-light tracking-wide text-white">
                {fragrance.name}
              </h3>
              <p className="mt-1 font-mono text-[10px] tracking-[0.24em] text-silver">
                {fragrance.concentration} · {fragrance.oilPercentage} OIL
              </p>

              <p className="mt-5 text-sm leading-relaxed text-silver/80">
                {fragrance.story}
              </p>

              {/* Specs Grid */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/[0.08] py-5">
                <div>
                  <span className="block font-mono text-[9px] tracking-[0.22em] text-ash">
                    LONGEVITY
                  </span>
                  <span className="mt-1 block text-xs text-platinum">
                    {fragrance.specs.longevity}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] tracking-[0.22em] text-ash">
                    VESSEL
                  </span>
                  <span className="mt-1 block text-xs text-platinum">
                    {fragrance.specs.vesselWeight}
                  </span>
                </div>
              </div>

              {/* Volume Selector */}
              <div className="mt-6">
                <span className="block font-mono text-[10px] tracking-[0.24em] text-ash">
                  SELECT VOLUME
                </span>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {fragrance.sizes.map((s) => {
                    const active = s.ml === sizeObj.ml;
                    return (
                      <button
                        key={s.sku}
                        type="button"
                        onClick={() => setSelectedSizeMl(s.ml)}
                        className={`flex items-baseline justify-between border px-4 py-3 transition-all ${
                          active
                            ? 'border-white bg-white/[0.08] text-white'
                            : 'border-white/15 text-silver/70 hover:border-white/40'
                        }`}
                      >
                        <span className="font-mono text-xs tracking-wider">{s.ml} ML</span>
                        <span className="font-serif text-lg">${s.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <div className="inline-flex items-center justify-between border border-white/20 bg-white/[0.02] px-2">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-silver hover:text-white"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[32px] text-center font-mono text-xs text-white">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="p-2.5 text-silver hover:text-white"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <MagneticButton
                  variant="primary"
                  className="flex-1"
                  onClick={() => addToCart(fragrance.id, sizeObj.ml, quantity)}
                >
                  <span>ADD TO BAG — ${(sizeObj.price * quantity).toLocaleString()}</span>
                </MagneticButton>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-5">
              <span className="font-mono text-[9px] tracking-[0.22em] text-ash">
                COMPLIMENTARY 2 ML TESTER INCLUDED
              </span>
              <Link
                to={`/fragrance/${fragrance.slug}`}
                className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.22em] text-silver hover:text-white"
              >
                <span>FULL DOSSIER</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
