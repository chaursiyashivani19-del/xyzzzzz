import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OLFACTORY_PILLARS } from '@/data/fragrances';
import { SplitText } from '@/components/ui/SplitText';

export const IngredientsSection: React.FC = () => {
  const [activeTier, setActiveTier] = useState(0);
  const current = OLFACTORY_PILLARS[activeTier];

  return (
    <section
      id="notes"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#070709] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] tracking-[0.32em] text-ash">
              03 / INGREDIENTS &amp; OLFACTORY ARCHITECTURE
            </p>
            <SplitText
              text="ANATOMY OF DARKNESS"
              as="h2"
              className="mt-3 font-serif text-4xl font-light tracking-[0.04em] text-white sm:text-5xl lg:text-6xl"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs leading-relaxed text-silver/75 sm:text-sm">
              Structured in three deliberate temporal strata: an immediate metallic fracture, an
              austere resinous heart, and an obsidian base engineered to endure eighteen hours.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Macro Visual + Interactive Tier Tabs */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#0c0c10]">
              <img
                src="/images/ingredients-notes.jpg"
                alt="Raw perfumery elements on black obsidian: charred vetiver, black cardamom, liquid silver droplets, and curling smoke"
                loading="lazy"
                className="h-full w-full object-cover grayscale contrast-115 transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[9px] tracking-[0.26em] text-silver">
                <span>RAW BOTANICAL &amp; MINERAL STUDY</span>
                <span>COLD MACERATION</span>
              </div>
            </div>

            {/* Tier Selector Tabs */}
            <div className="grid grid-cols-3 gap-3" role="tablist" aria-label="Olfactory Note Tiers">
              {OLFACTORY_PILLARS.map((pillar, idx) => {
                const selected = idx === activeTier;
                return (
                  <button
                    key={pillar.tier}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTier(idx)}
                    className={`border px-3 py-4 text-left transition-all duration-300 ${
                      selected
                        ? 'border-white/55 bg-white/[0.08] text-white'
                        : 'border-white/10 bg-white/[0.02] text-silver/70 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span className="block font-mono text-[9px] tracking-[0.2em] text-ash">
                      {pillar.tier.split(' / ')[0]}
                    </span>
                    <span className="mt-1.5 block font-mono text-[10px] tracking-[0.18em]">
                      {pillar.tier.split(' / ')[1]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Animated Pyramid Detail Panel */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#0b0b0e] p-7 sm:p-10 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.tier}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 font-mono text-[10px] tracking-[0.26em] text-ash">
                    <span>{current.tier}</span>
                    <span className="text-silver">{current.subtitle}</span>
                  </div>

                  <h3 className="mt-6 font-serif text-3xl font-light tracking-wide text-white sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-silver/80">
                    {current.description}
                  </p>
                </div>

                <div className="mt-8 space-y-5 border-t border-white/[0.08] pt-6">
                  {current.elements.map((el, i) => (
                    <div key={el.label} className="group">
                      <div className="flex items-baseline justify-between">
                        <span className="font-serif text-xl font-light text-white">
                          {el.label}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.18em] text-ash">
                          {el.detail}
                        </span>
                      </div>
                      <div className="mt-2 h-[1px] w-full overflow-hidden bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${88 - i * 10}%` }}
                          transition={{ duration: 0.75, delay: 0.1 * i, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-ash via-silver to-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
