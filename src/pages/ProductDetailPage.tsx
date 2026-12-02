import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Heart,
  Layers,
  Minus,
  Plus,
  RotateCw,
} from 'lucide-react';
import { FRAGRANCES, OlfactoryNote } from '@/data/fragrances';
import { useStore } from '@/context/StoreContext';
import { CameraPreset, ProductShowcaseCanvas } from '@/components/three/ProductShowcaseCanvas';
import { BottleFallbackCard } from '@/components/three/BottleFallbackCard';
import { MagneticButton } from '@/components/ui/MagneticButton';

const NoteGroup: React.FC<{ title: string; notes: OlfactoryNote[] }> = ({ title, notes }) => (
  <div className="border border-white/10 bg-[#08080b] p-6">
    <span className="font-mono text-[10px] tracking-[0.28em] text-ash">{title}</span>
    <div className="mt-5 space-y-5">
      {notes.map((n) => (
        <div key={n.name}>
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="font-serif text-xl font-light text-white">{n.name}</h4>
            <span className="font-mono text-[9px] tracking-[0.18em] text-ash">{n.origin}</span>
          </div>
          <p className="mt-1 text-xs text-silver/70">{n.descriptor}</p>
          <div className="mt-2.5 h-[1px] w-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-ash via-silver to-white"
              style={{ width: `${n.intensity}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const fragrance = FRAGRANCES.find((f) => f.slug === slug);

  const [selectedSizeMl, setSelectedSizeMl] = useState<number>(100);
  const [quantity, setQuantity] = useState(1);
  const [preset, setPreset] = useState<CameraPreset>('front');
  const [capOpen, setCapOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setQuantity(1);
    setPreset('front');
    setCapOpen(false);
    if (fragrance) {
      document.title = `${fragrance.name} (${fragrance.code}) — NOCTIVÈRE`;
    }
  }, [slug, fragrance]);

  if (!fragrance) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#050505] px-6 pt-24 text-center">
        <p className="font-mono text-[10px] tracking-[0.3em] text-ash">ARCHIVE 404</p>
        <h1 className="mt-3 font-serif text-4xl font-light text-white">
          Vessel Not Found
        </h1>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-8 border border-white/25 px-6 py-3 font-mono text-[10px] tracking-[0.26em] text-platinum hover:bg-white hover:text-obsidian"
        >
          RETURN TO EXHIBITION
        </button>
      </main>
    );
  }

  const sizeObj =
    fragrance.sizes.find((s) => s.ml === selectedSizeMl) ?? fragrance.sizes[0];
  const wishlisted = isWishlisted(fragrance.id);
  const related = FRAGRANCES.filter((f) => f.id !== fragrance.id);

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#050505] px-5 pb-24 pt-28 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Breadcrumb */}
        <div className="mb-10 flex items-center justify-between border-b border-white/[0.08] pb-5">
          <Link
            to="/#collection"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-silver transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>BACK TO COLLECTION</span>
          </Link>
          <span className="font-mono text-[10px] tracking-[0.26em] text-ash">
            {fragrance.code} · {fragrance.batchCode}
          </span>
        </div>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 3D Stage */}
          <div className="border border-white/10 bg-[#08080b] lg:sticky lg:top-28 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5 font-mono text-[9px] tracking-[0.24em] text-ash">
              <span className="inline-flex items-center gap-2">
                <RotateCw className="h-3 w-3 text-silver" />
                360° REALTIME VESSEL
              </span>
              <span>{fragrance.silhouette.toUpperCase()} FLACON</span>
            </div>

            <div className="h-[440px] w-full sm:h-[560px]">
              <ProductShowcaseCanvas
                fragrance={fragrance}
                preset={preset}
                capOpen={capOpen}
                autoRotate={!capOpen}
                scale={1.18}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] bg-[#060608] px-5 py-3.5">
              <div className="flex flex-wrap gap-2">
                {(['front', 'profile', 'atomizer', 'base'] as CameraPreset[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setPreset(p);
                      if (p === 'atomizer') setCapOpen(true);
                    }}
                    className={`border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] ${
                      preset === p
                        ? 'border-white/60 bg-white/10 text-white'
                        : 'border-white/10 text-ash hover:border-white/30 hover:text-silver'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setCapOpen((v) => !v)}
                className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[9px] tracking-[0.22em] ${
                  capOpen
                    ? 'border-white bg-white text-obsidian'
                    : 'border-white/20 text-silver hover:border-white/50'
                }`}
              >
                <Layers className="h-3 w-3" />
                <span>{capOpen ? 'SEAL CAP' : 'LIFT CAP'}</span>
              </button>
            </div>
          </div>

          {/* Right Product Dossier & Acquisition */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div className="border border-white/10 bg-[#09090c] p-7 sm:p-10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.28em] text-silver">
                  {fragrance.concentration} · {fragrance.oilPercentage}
                </span>
                <button
                  type="button"
                  onClick={() => toggleWishlist(fragrance.id)}
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[9px] tracking-[0.2em] ${
                    wishlisted
                      ? 'border-white bg-white text-obsidian'
                      : 'border-white/15 text-silver hover:border-white/40'
                  }`}
                >
                  <Heart className={`h-3 w-3 ${wishlisted ? 'fill-current' : ''}`} />
                  <span>{wishlisted ? 'SAVED' : 'SAVE'}</span>
                </button>
              </div>

              <h1 className="mt-4 font-serif text-4xl font-light tracking-wide text-white sm:text-5xl">
                {fragrance.name}
              </h1>
              <p className="mt-3 font-serif text-lg italic text-silver/85">
                “{fragrance.tagline}”
              </p>

              <p className="mt-5 text-sm leading-relaxed text-silver/80">
                {fragrance.story}
              </p>

              <div className="mt-6 border-l border-white/20 pl-4 text-xs leading-relaxed text-ash">
                <span className="block font-mono text-[9px] tracking-[0.24em] text-silver">
                  INSPIRATION
                </span>
                {fragrance.inspiration}
              </div>

              {/* Volume Selection */}
              <div className="mt-7">
                <span className="font-mono text-[10px] tracking-[0.24em] text-ash">
                  VOLUME &amp; EDITION
                </span>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {fragrance.sizes.map((s) => {
                    const active = s.ml === sizeObj.ml;
                    return (
                      <button
                        key={s.sku}
                        type="button"
                        onClick={() => setSelectedSizeMl(s.ml)}
                        className={`flex flex-col border px-4 py-3.5 text-left transition-all ${
                          active
                            ? 'border-white bg-white/[0.08] text-white'
                            : 'border-white/15 text-silver/70 hover:border-white/40'
                        }`}
                      >
                        <div className="flex w-full items-baseline justify-between">
                          <span className="font-mono text-xs">{s.ml} ML</span>
                          <span className="font-serif text-xl">${s.price}</span>
                        </div>
                        <span className="mt-1 font-mono text-[9px] text-ash">{s.flOz}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & CTA */}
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

            {/* Technical Specs */}
            <div className="grid grid-cols-2 gap-4 border border-white/10 bg-[#08080b] p-6">
              <div>
                <span className="font-mono text-[9px] tracking-[0.22em] text-ash">SILLAGE</span>
                <p className="mt-1 text-xs text-platinum">{fragrance.specs.sillage}</p>
              </div>
              <div>
                <span className="font-mono text-[9px] tracking-[0.22em] text-ash">
                  LONGEVITY
                </span>
                <p className="mt-1 text-xs text-platinum">{fragrance.specs.longevity}</p>
              </div>
              <div>
                <span className="font-mono text-[9px] tracking-[0.22em] text-ash">CLIMATE</span>
                <p className="mt-1 text-xs text-platinum">{fragrance.specs.temperature}</p>
              </div>
              <div>
                <span className="font-mono text-[9px] tracking-[0.22em] text-ash">VESSEL</span>
                <p className="mt-1 text-xs text-platinum">{fragrance.specs.vesselWeight}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Olfactory Architecture Breakdown */}
        <section className="mt-20 border-t border-white/[0.08] pt-16">
          <p className="font-mono text-[10px] tracking-[0.32em] text-ash">
            OLFACTORY COMPOSITION
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-white sm:text-4xl">
            Structural Note Breakdown
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <NoteGroup title="01 / TOP NOTES" notes={fragrance.notes.top} />
            <NoteGroup title="02 / HEART NOTES" notes={fragrance.notes.heart} />
            <NoteGroup title="03 / BASE NOTES" notes={fragrance.notes.base} />
          </div>
        </section>

        {/* Other Editions */}
        <section className="mt-20 border-t border-white/[0.08] pt-16">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.32em] text-ash">
                CONTINUE THE ARCHIVE
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light text-white sm:text-4xl">
                Companion Editions
              </h2>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/fragrance/${item.slug}`}
                className="group flex items-center gap-5 border border-white/10 bg-[#08080b] p-5 transition-colors hover:border-white/40"
              >
                <div className="flex h-28 w-24 shrink-0 items-center justify-center bg-[#0d0d11]">
                  <div className="scale-[0.45]">
                    <BottleFallbackCard fragrance={item} size="sm" />
                  </div>
                </div>
                <div className="flex-1">
                  <span className="font-mono text-[9px] tracking-[0.22em] text-ash">
                    {item.code}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-light text-white group-hover:text-silver">
                    {item.name}
                  </h3>
                  <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-silver/80">
                    <span>FROM ${item.sizes[0].price}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </motion.main>
  );
};
