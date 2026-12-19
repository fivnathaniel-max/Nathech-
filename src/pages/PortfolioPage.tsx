import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { useVideoPlayer } from '../components/VideoPlayerModal';
import { PORTFOLIO_ITEMS, TRANSFORMATION_CASES } from '../data/studioData';
import { portfolioVideos, studioReels, type VideoEntry } from '../data/videos';

const FILTERS = [
  'All',
  '3D Trailers',
  'Studio Reels',
  'A+ Storefronts',
  'Pitch Decks',
] as const;
type FilterValue = (typeof FILTERS)[number];

interface GalleryCardItem {
  id: string;
  title: string;
  category: Exclude<FilterValue, 'All'>;
  meta: string;
  description: string;
  footerLeft: string;
  footerRight: string;
  image: string;
  video?: VideoEntry;
}

const GALLERY_ITEMS: GalleryCardItem[] = [
  ...portfolioVideos.map((v) => ({
    id: v.id,
    title: v.title,
    category: '3D Trailers' as const,
    meta: v.category,
    description: v.subtitle || 'Playable 4K cinema master preview.',
    footerLeft: 'Play Video Preview',
    footerRight: v.duration,
    image: v.thumbnail,
    video: v,
  })),
  ...studioReels.map((v) => ({
    id: v.id,
    title: v.title,
    category: 'Studio Reels' as const,
    meta: v.category,
    description: v.subtitle || 'NathechStudio showreel excerpt.',
    footerLeft: 'Play Studio Reel',
    footerRight: v.duration,
    image: v.thumbnail,
    video: v,
  })),
  ...PORTFOLIO_ITEMS.filter(
    (item) => item.category === 'A+ Storefronts' || item.category === 'Pitch Decks'
  ).map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category as 'A+ Storefronts' | 'Pitch Decks',
    meta: item.genre,
    description: item.description,
    footerLeft: item.metric,
    footerRight: item.durationOrSpec,
    image: item.image,
  })),
];

export const PortfolioPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterValue>('All');
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const { openVideo } = useVideoPlayer();

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero */}
      <section className="studio-hero-ambient border-b border-white/10 py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
            Selected Works · 2026 Showcase
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.08] mb-5">
            Portfolio &amp; 3D Showroom
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Inspect playable 3D book trailers, studio reels, conversion-engineered Amazon A+ storefronts, pitch decks, and interactive Before/After transformations.
          </p>
        </div>
      </section>

      {/* Filterable Gallery */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  filter === tab
                    ? 'bg-[#F5C542] text-[#0A0A0A] gold-glow-btn'
                    : 'bg-[#14120E] border border-[#D4AF37]/20 text-gray-300 hover:border-[#D4AF37]/50 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => {
              const isPlayable = Boolean(item.video);
              return (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28 }}
                  onClick={isPlayable ? () => openVideo(item.video!) : undefined}
                  className={`rounded-2xl studio-card overflow-hidden flex flex-col ${
                    isPlayable ? 'cursor-pointer group' : ''
                  }`}
                >
                  <div className="relative aspect-[16/10] bg-black overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      fallbackTitle={item.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14120E] via-black/25 to-transparent" />
                    {isPlayable && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openVideo(item.video!);
                          }}
                          aria-label={`Play ${item.title}`}
                          className="absolute inset-0 flex items-center justify-center cursor-pointer"
                        >
                          <span className="w-14 h-14 rounded-full bg-[#F5C542] text-[#0A0A0A] flex items-center justify-center shadow-[0_0_26px_rgba(245,197,66,0.45)] group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </button>
                        <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/75 border border-[#D4AF37]/30 text-[11px] font-semibold text-[#F5C542] tabular-nums pointer-events-none">
                          {item.footerRight}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-xs text-[#D4AF37] font-medium mb-1.5">
                        {item.category} · {item.meta}
                      </p>
                      <h2 className="font-serif text-xl text-white font-semibold mb-2 group-hover:text-[#F5C542] transition-colors">
                        {item.title}
                      </h2>
                      <p className="text-sm text-gray-400 leading-relaxed mb-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs">
                      <span
                        className={
                          isPlayable
                            ? 'text-[#F5C542] font-semibold inline-flex items-center gap-1.5'
                            : 'text-white font-medium'
                        }
                      >
                        {isPlayable && <Play className="w-3 h-3 fill-current" />}
                        {item.footerLeft}
                      </span>
                      <span className="text-gray-500 shrink-0 tabular-nums">
                        {item.footerRight}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expanded Before/After Transformation Case Studies */}
      <section className="py-20 bg-[#0E0D0B] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-3">
              Interactive Comparisons
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-4">
              Storefront Transformation Archive
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              Select a book case study below and drag the handle to inspect the Before and After Amazon listing architecture.
            </p>
          </Reveal>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {TRANSFORMATION_CASES.map((tc, idx) => (
              <button
                key={tc.id}
                type="button"
                onClick={() => setActiveCaseIndex(idx)}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  idx === activeCaseIndex
                    ? 'bg-[#D4AF37] text-[#0A0A0A]'
                    : 'bg-[#14120E] border border-[#D4AF37]/20 text-gray-300 hover:border-[#D4AF37]/50 hover:text-white'
                }`}
              >
                {tc.title}
              </button>
            ))}
          </div>

          <BeforeAfterSlider item={TRANSFORMATION_CASES[activeCaseIndex]} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-4">
            Ready to Stage Your Next Bestseller?
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mb-8 leading-relaxed">
            Start with our complimentary 3-Point Rufus &amp; Storefront Audit to see exactly which division will unlock the highest return for your title.
          </p>
          <Link
            to="/audit"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#F5C542] text-[#0A0A0A] font-bold text-sm hover:bg-[#EAB308] transition-all gold-glow-btn"
          >
            Claim Free Storefront Audit
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
