import React from 'react';
import { Fragrance } from '@/data/fragrances';

interface BottleFallbackCardProps {
  fragrance: Fragrance;
  size?: 'sm' | 'lg';
}

export const BottleFallbackCard: React.FC<BottleFallbackCardProps> = ({
  fragrance,
  size = 'sm',
}) => {
  const isLarge = size === 'lg';
  const widthClass =
    fragrance.silhouette === 'apothecary'
      ? isLarge
        ? 'w-52 h-52'
        : 'w-32 h-32'
      : fragrance.silhouette === 'fluted'
      ? isLarge
        ? 'w-36 h-60 rounded-full'
        : 'w-24 h-40 rounded-full'
      : isLarge
      ? 'w-44 h-60'
      : 'w-28 h-40';

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Studio backdrop glow */}
      <div
        className={`pointer-events-none absolute rounded-full bg-white/[0.06] blur-3xl ${
          isLarge ? 'h-72 w-72' : 'h-40 w-40'
        }`}
      />

      {/* Cap */}
      <div
        className={`relative z-10 border border-white/25 bg-gradient-to-r from-[#5a5c64] via-[#e4e6ed] to-[#3f4148] shadow-2xl ${
          isLarge ? 'h-16 w-20' : 'h-10 w-12'
        } ${fragrance.silhouette === 'fluted' ? 'rounded-t-md' : 'rounded-t-sm'}`}
      />

      {/* Neck collar */}
      <div
        className={`relative z-10 border-x border-white/20 bg-gradient-to-r from-[#2e3036] via-[#d0d3dc] to-[#1e1f24] ${
          isLarge ? 'h-3.5 w-10' : 'h-2.5 w-6'
        }`}
      />

      {/* Smoked Crystal Flacon */}
      <div
        className={`relative z-10 flex items-center justify-center overflow-hidden border border-white/20 bg-gradient-to-br from-[#23242b]/85 via-[#09090b]/95 to-[#1a1b20]/80 shadow-[0_30px_70px_rgba(0,0,0,0.95)] backdrop-blur-md ${widthClass} rounded-sm`}
      >
        {/* Fluted lines if fluted */}
        {fragrance.silhouette === 'fluted' && (
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent, transparent 6px, rgba(255,255,255,0.22) 7px, transparent 8px)',
            }}
          />
        )}

        {/* Internal dark liquid level */}
        <div className="pointer-events-none absolute inset-x-2 bottom-2 top-6 rounded-[2px] bg-gradient-to-b from-white/[0.04] via-[#050507]/90 to-[#020203]" />

        {/* Rim light specular streaks */}
        <div className="pointer-events-none absolute inset-y-2 left-1.5 w-[2px] bg-gradient-to-b from-white/50 via-white/10 to-transparent" />
        <div className="pointer-events-none absolute inset-y-3 right-2 w-[1px] bg-gradient-to-b from-white/20 via-transparent to-white/20" />

        {/* Engraved Obsidian Plaque */}
        <div
          className={`relative z-10 flex flex-col items-center justify-between border border-white/30 bg-[#060608]/95 text-center shadow-inner ${
            isLarge ? 'h-36 w-28 px-2.5 py-3.5' : 'h-24 w-20 px-1.5 py-2'
          }`}
        >
          <span
            className={`font-display uppercase tracking-[0.26em] text-silver ${
              isLarge ? 'text-[8px]' : 'text-[6px]'
            }`}
          >
            NOCTIVÈRE
          </span>
          <div className="my-auto flex flex-col items-center">
            <span
              className={`font-mono text-ash ${isLarge ? 'text-[7px]' : 'text-[5px]'}`}
            >
              {fragrance.code}
            </span>
            <span
              className={`mt-1 font-serif leading-tight tracking-wider text-white ${
                isLarge ? 'text-xs' : 'text-[8px]'
              }`}
            >
              {fragrance.name}
            </span>
          </div>
          <span
            className={`font-mono tracking-[0.18em] text-ash ${
              isLarge ? 'text-[7px]' : 'text-[5px]'
            }`}
          >
            {fragrance.oilPercentage} EXTRAIT
          </span>
        </div>
      </div>

      {/* Shadow reflection */}
      <div
        className={`mt-3 rounded-full bg-white/[0.07] blur-md ${
          isLarge ? 'h-3 w-36' : 'h-2 w-24'
        }`}
      />
    </div>
  );
};
