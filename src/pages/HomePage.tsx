import React from 'react';
import {
  ArrowRight,
  Check,
  Clapperboard,
  Cpu,
  EyeOff,
  Film,
  Layers,
  Lock,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  DIVISIONS,
  STUDIO_IMAGES,
  TRANSFORMATION_CASES,
} from '../data/studioData';
import { heroShowreel, studioReels } from '../data/videos';
import { AuditForm } from '../components/AuditForm';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { useVideoPlayer } from '../components/VideoPlayerModal';

const DIVISION_ICONS = {
  cpu: Cpu,
  layers: Layers,
  clapperboard: Clapperboard,
  film: Film,
};

const PAIN_POINTS = [
  {
    title: 'Outdated Keywords',
    subtitle: 'Ignored by Rufus AI',
    detail:
      'Legacy single-word tags fail Amazon’s 2026 conversational intent graph, leaving great titles invisible to high-intent readers.',
  },
  {
    title: 'Blank Pages',
    subtitle: 'Amateur KDP Storefronts',
    detail:
      'Unformatted wall-of-text blurbs and missing A+ Content bleed paid clicks before shoppers ever consider clicking Buy Now.',
  },
  {
    title: 'Boring 2D Graphics',
    subtitle: 'Skipped on BookTok & Ads',
    detail:
      'Flat static mockups vanish in under a second across BookTok, Reels, and Sponsored Video feeds dominated by cinema-grade visuals.',
  },
];

const SYSTEM_PILLARS = [
  {
    number: '01',
    title: 'AI-Powered SEO Strategy',
    detail: 'Structured metadata tuned for Rufus Q&A and COSMO buyer intent.',
  },
  {
    number: '02',
    title: 'High-Converting Storefronts',
    detail: 'HTML blurbs, trope footers, editorial quotes, and alt-text A+ modules.',
  },
  {
    number: '03',
    title: 'Cinematic Production',
    detail: '4K 3D book trailers, VFX, cast voiceover, and vertical ad cuts.',
  },
  {
    number: '04',
    title: 'Industry-Ready Pitch Decks',
    detail: '12–15 slide studio decks, treatments, and Author EPKs.',
  },
];

const TRUST_PILLARS = [
  {
    icon: Lock,
    title: 'No Password Required',
    detail: 'We never ask for your Amazon login, 2FA codes, or credentials.',
  },
  {
    icon: EyeOff,
    title: 'No Account Access',
    detail: 'Zero collaborator seats, zero third-party browser extensions.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Risk',
    detail: '100% compliant copy-paste implementation kits you control completely.',
  },
];

export const HomePage: React.FC = () => {
  const { openVideo } = useVideoPlayer();
  const featuredTransformation = TRANSFORMATION_CASES[0];

  const scrollToDivisions = () => {
    const el = document.getElementById('divisions');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#0A0A0A]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden studio-hero-ambient border-b border-white/10">
        {/* Subtle studio photography blend */}
        <div className="absolute inset-0 opacity-22 pointer-events-none">
          <SafeImage
            src={STUDIO_IMAGES.heroStudio}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/75 to-[#0A0A0A]" />
        </div>
        {/* Dark architectural grid */}
        <div className="absolute inset-0 studio-grid-bg pointer-events-none opacity-65" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-32 text-center">
          <Reveal y={14}>
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37] mb-5">
              NathechStudio
            </p>

            <h1 className="font-serif font-semibold text-white text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.08] tracking-[-0.015em] max-w-5xl mx-auto mb-7">
              Where Bestselling Amazon AI Engineering Meets Hollywood-Grade Book Production.
            </h1>

            <p className="text-base sm:text-lg font-semibold tracking-wide text-white mb-4">
              Optimize. Convert. Cinematize. Adapt.
            </p>

            <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
              We transform indie and traditionally published books into algorithmic Amazon bestsellers and film-ready intellectual property through a complete four-pillar growth studio.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={scrollToDivisions}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#F5C542] text-[#0A0A0A] font-bold text-sm hover:bg-[#EAB308] transition-all gold-glow-btn cursor-pointer whitespace-nowrap"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => openVideo(heroShowreel)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#14120E]/90 border border-white/20 text-white font-semibold text-sm hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-all cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch Our Showreel
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. PROBLEM VS. SOLUTION COMPARISON */}
      <section className="py-20 md:py-28 bg-[#0E0D0B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-semibold mb-4">
              Why 90% of Books Fail in 2026
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Great writing no longer wins alone. Discovery, conversion, visual velocity, and rights positioning decide which titles break out and which stay buried.
            </p>
          </Reveal>

          {/* Top Row: 3 Pain Point Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PAIN_POINTS.map((pain, idx) => (
              <Reveal key={pain.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-[#141414] border border-white/10 hover:border-[#EF4444]/40 transition-colors p-7">
                  <div className="w-11 h-11 rounded-full bg-[#EF4444]/15 border border-[#EF4444]/45 text-[#EF4444] flex items-center justify-center mb-5">
                    <X className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-white font-semibold mb-1.5">
                    {pain.title}
                  </h3>
                  <p className="text-sm font-medium text-[#EF4444] mb-3">
                    {pain.subtitle}
                  </p>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {pain.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Center VS Divider */}
          <div className="relative flex items-center justify-center my-12 md:my-14">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute w-12 h-12 rounded-full bg-[#0E0D0B] border-2 border-[#D4AF37] text-[#D4AF37] font-sans text-xs font-bold tracking-wider flex items-center justify-center shadow-[0_0_24px_rgba(212,175,55,0.28)]">
              VS
            </div>
          </div>

          {/* Bottom Row: 4 Solution Cards */}
          <Reveal className="text-center mb-8">
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold">
              The NathechStudio Full-Stack System
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SYSTEM_PILLARS.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 0.05}>
                <div className="h-full rounded-2xl studio-card studio-radial-top p-6">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45 text-[#D4AF37] flex items-center justify-center mb-4">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-lg sm:text-xl text-white font-semibold mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FLAGSHIP DIVISIONS GRID (2x2) */}
      <section
        id="divisions"
        className="py-20 md:py-28 bg-[#0A0A0A] border-b border-white/10 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-3">
              Four Integrated Divisions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-semibold mb-4">
              The Complete Author Growth Journey
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Deploy a single pillar or unite all four into an end-to-end launch engine engineered for algorithmic rank, retail conversion, and screen adaptation.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {DIVISIONS.map((div, idx) => {
              const Icon = DIVISION_ICONS[div.icon];
              return (
                <Reveal key={div.id} delay={idx * 0.06}>
                  <Link
                    to={div.route}
                    className="group flex flex-col justify-between h-full rounded-2xl studio-card studio-radial-top p-8 lg:p-10"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-6">
                        <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/35 text-[#D4AF37] flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors">
                          <Icon className="w-6 h-6 stroke-[1.75]" />
                        </div>
                        <span className="text-xs font-semibold text-gray-500 tabular-nums">
                          {div.number} · {div.turnaround}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold mb-2">
                        {div.number}. {div.title}
                      </h3>
                      <p className="text-sm font-semibold text-[#D4AF37] mb-4">
                        {div.tagline}
                      </p>
                      <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-6">
                        {div.description}
                      </p>

                      <ul className="space-y-2.5 border-t border-white/10 pt-5 mb-8">
                        {div.deliverables.map((d) => (
                          <li
                            key={d}
                            className="flex items-center gap-2.5 text-sm text-gray-200"
                          >
                            <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37] group-hover:text-white transition-colors">
                        Explore Division
                      </span>
                      <span className="w-10 h-10 rounded-full bg-[#D4AF37] text-[#0A0A0A] flex items-center justify-center group-hover:translate-x-1 transition-transform">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3.5 STUDIO REELS STRIP */}
      <section className="py-20 md:py-24 bg-[#0B0A08] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-2">
                Cinema Reels
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold">
                Studio Reels &amp; Trailers
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#D4AF37] hover:text-[#F5C542] transition-colors whitespace-nowrap shrink-0"
            >
              View All Videos <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {studioReels.map((reel, idx) => (
              <Reveal key={reel.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => openVideo(reel)}
                  aria-label={`Play ${reel.title}`}
                  className="group w-full text-left rounded-2xl studio-card overflow-hidden flex flex-col cursor-pointer h-full"
                >
                  <div className="relative aspect-video bg-black overflow-hidden">
                    <SafeImage
                      src={reel.thumbnail}
                      alt={reel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      fallbackTitle={reel.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14120E] via-black/25 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[#F5C542] text-[#0A0A0A] flex items-center justify-center shadow-[0_0_24px_rgba(245,197,66,0.45)] group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                    <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-black/75 border border-[#D4AF37]/30 text-[11px] font-semibold text-[#F5C542] tabular-nums">
                      {reel.duration}
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37] mb-1">
                        {reel.category}
                      </p>
                      <h3 className="font-serif text-base sm:text-lg text-white font-semibold leading-snug group-hover:text-[#F5C542] transition-colors">
                        {reel.title}
                      </h3>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE BEFORE / AFTER SLIDER */}
      <section className="py-20 md:py-28 bg-[#0E0D0B] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-3">
              Case Study Transformation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-semibold mb-4">
              From Ordinary to Outstanding
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Drag the divider across <span className="text-white font-medium">The Last Crown</span> to compare a standard unoptimized KDP page against a full NathechStudio Engine storefront overhaul.
            </p>
          </Reveal>

          <Reveal>
            <BeforeAfterSlider item={featuredTransformation} />
          </Reveal>

          <div className="mt-10 text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-[#D4AF37]/50 text-[#D4AF37] font-semibold text-sm hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all whitespace-nowrap"
            >
              View More Transformations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TRUST & SECURITY BANNER */}
      <section className="py-16 md:py-24 bg-[#0A0A0A] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl bg-[#12100C] border border-[#D4AF37]/25 p-8 sm:p-10 md:p-12 studio-radial-top">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white font-semibold mb-4">
                  100% Safe, No-KDP-Password Guarantee
                </h2>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Every NathechStudio deliverable arrives as a clean, ready-to-paste implementation kit—complete with formatted copy blocks, indexed image alt-text, and placement checklists—so you keep complete ownership and control over your Amazon KDP account.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10">
                {TRUST_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="flex flex-col items-center text-center px-3"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#D4AF37]/12 border border-[#D4AF37]/40 text-[#D4AF37] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif text-xl text-white font-semibold mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. LEAD CAPTURE FORM + CLOSING QUOTE */}
      <section className="py-20 md:py-28 bg-[#0C0B09]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <AuditForm />
          </Reveal>

          <Reveal className="mt-14 text-center">
            <p className="font-serif italic text-xl sm:text-2xl text-white/90 mb-2">
              “Let’s turn your book into a global success.”
            </p>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
              — NathechStudio
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
