import React, { useCallback, useRef, useState } from 'react';
import { Award, Check, ChevronLeft, ChevronRight, Star, AlertCircle } from 'lucide-react';
import type { TransformationCase } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface BeforeAfterSliderProps {
  item: TransformationCase;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ item }) => {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full rounded-2xl overflow-hidden border border-white/12 select-none touch-none bg-[#12100D] cursor-ew-resize"
      >
        {/* AFTER Layer (Base full width - Right side visible) */}
        <div className="w-full bg-gradient-to-br from-[#16130C] via-[#14120D] to-[#0C0B09] p-5 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[#D4AF37]/20">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              After (NathechStudio Engine)
            </span>
            <span className="text-xs text-[#D4AF37]/90 font-medium">
              {item.after.rank}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Deluxe Book Cover */}
            <div className="md:col-span-4">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-[#D4AF37]/35 shadow-2xl shadow-[#D4AF37]/10 bg-black">
                <SafeImage
                  src={item.coverImage}
                  alt={`${item.title} Deluxe Edition Cover`}
                  className="w-full h-full object-cover"
                  fallbackTitle={item.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#D4AF37] text-[#0A0A0A] text-[10px] font-bold uppercase tracking-wider">
                    <Award className="w-3 h-3" /> {item.after.bestsellerTag}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-1">
                    {item.after.editionLabel}
                  </p>
                  <p className="font-serif text-xl sm:text-2xl text-white font-semibold leading-tight">
                    {item.title}
                  </p>
                  <p className="text-xs text-white/75 mt-1">{item.author}</p>
                </div>
              </div>
            </div>

            {/* Optimized Amazon Details */}
            <div className="md:col-span-8 space-y-4 text-left">
              <div>
                <p className="text-xs text-[#D4AF37] font-medium mb-1">
                  {item.after.editionLabel} · {item.genre}
                </p>
                <h4 className="font-serif text-2xl sm:text-3xl text-white font-semibold">
                  {item.title}
                </h4>
                <div className="flex flex-wrap items-center gap-2.5 mt-2 text-sm">
                  <div className="flex items-center gap-0.5 text-[#D4AF37]" aria-label={`${item.after.rating} out of 5 stars`}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                    ))}
                  </div>
                  <span className="font-semibold text-white tabular-nums">
                    {item.after.rating}
                  </span>
                  <span className="text-white/40">·</span>
                  <span className="text-[#D4AF37] font-semibold tabular-nums">
                    {item.after.reviews}
                  </span>
                  <span className="text-white/40">·</span>
                  <span className="text-white font-medium tabular-nums">
                    {item.after.price}
                  </span>
                </div>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-4">
                <p className="text-sm sm:text-base font-semibold text-white">
                  {item.after.hook}
                </p>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {item.after.blurb}
                </p>
              </div>

              <p className="text-xs sm:text-sm italic text-amber-200/90 py-2 border-y border-[#D4AF37]/20">
                {item.after.editorialQuote}
              </p>

              {/* Trope Footer */}
              <div>
                <p className="text-[11px] uppercase tracking-wider text-gray-400 mb-1.5">
                  Trope Footer & Rufus Intent Hooks
                </p>
                <p className="text-xs sm:text-sm text-white/90">
                  {item.after.tropeFooter.join('  ·  ')}
                </p>
              </div>

              {/* A+ Content Modules */}
              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] uppercase tracking-wider text-[#D4AF37]">
                  Custom A+ Content Installed
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {item.after.aplusModules.map((mod) => (
                    <div
                      key={mod}
                      className="flex items-start gap-2 rounded-lg bg-[#D4AF37]/8 border border-[#D4AF37]/25 p-2.5 text-xs text-white/85"
                    >
                      <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BEFORE Layer (Clipped overlay on left side) */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#1B1A19] via-[#171616] to-[#111010] p-5 sm:p-8 lg:p-10 pointer-events-none"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-white/10">
            <span className="text-xs font-semibold uppercase tracking-wider text-red-400">
              Before · Standard KDP
            </span>
            <span className="text-xs text-gray-400">{item.before.rank}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Muted Plain Book Cover */}
            <div className="md:col-span-4">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-white/10 bg-[#222] grayscale contrast-75 opacity-75">
                <SafeImage
                  src={item.coverImage}
                  alt={`${item.title} Standard Listing Cover`}
                  className="w-full h-full object-cover"
                  fallbackTitle={item.title}
                />
                <div className="absolute inset-0 bg-black/45" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-sans text-lg text-gray-200 font-normal">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{item.author}</p>
                </div>
              </div>
            </div>

            {/* Plain Unoptimized Details */}
            <div className="md:col-span-8 space-y-4 text-left">
              <div>
                <p className="text-xs text-gray-500 mb-1">
                  {item.before.editionLabel}
                </p>
                <h4 className="font-sans text-2xl sm:text-3xl text-gray-300 font-normal">
                  {item.title}
                </h4>
                <div className="flex flex-wrap items-center gap-2.5 mt-2 text-sm text-gray-400">
                  <div className="flex items-center gap-0.5 text-gray-500">
                    {[0, 1, 2, 3].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-gray-500" />
                    ))}
                    <Star className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="tabular-nums">{item.before.rating}</span>
                  <span className="text-gray-600">·</span>
                  <span className="tabular-nums">{item.before.reviews}</span>
                  <span className="text-gray-600">·</span>
                  <span className="tabular-nums">{item.before.price}</span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="text-sm text-gray-400 leading-relaxed">
                  {item.before.blurb}
                </p>
              </div>

              <div className="space-y-2 py-2 border-y border-white/10 text-xs text-gray-500">
                <p className="flex items-center gap-2">
                  <AlertCircle className="w-3.5 h-3.5 text-red-400/80 shrink-0" />
                  <span>{item.before.aplusStatus}</span>
                </p>
                <p className="flex items-center gap-2">
                  <AlertCircle className="w-3.5 h-3.5 text-red-400/80 shrink-0" />
                  <span>{item.before.tropeFooter}</span>
                </p>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-wider text-gray-500 mb-1.5">
                  Broad Legacy Categories
                </p>
                <p className="text-xs sm:text-sm text-gray-400">
                  {item.before.categories.join('  ·  ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Emerald Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#D4AF37] pointer-events-none z-20"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#0A0A0A] border-2 border-[#D4AF37] text-[#D4AF37] flex items-center justify-center shadow-lg shadow-black/80">
            <ChevronLeft className="w-4 h-4 -mr-0.5" />
            <ChevronRight className="w-4 h-4 -ml-0.5" />
          </div>
        </div>

        {/* Accessible Range Fallback */}
        <input
          type="range"
          min={4}
          max={96}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare Before and After Amazon listing for ${item.title}`}
          className="sr-only"
        />
      </div>

      {/* Caption Row & Quick Toggle Buttons */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
        <p className="text-gray-400">
          Outcome: <span className="text-white font-medium">{item.outcome}</span>
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPosition(88)}
            className="px-3 py-1.5 rounded-md border border-white/10 text-gray-300 hover:border-red-400/50 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            Inspect Before
          </button>
          <button
            type="button"
            onClick={() => setPosition(50)}
            className="px-3 py-1.5 rounded-md border border-white/10 text-gray-300 hover:border-[#D4AF37]/50 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            Split 50/50
          </button>
          <button
            type="button"
            onClick={() => setPosition(12)}
            className="px-3 py-1.5 rounded-md border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            Inspect After
          </button>
        </div>
      </div>
    </div>
  );
};
