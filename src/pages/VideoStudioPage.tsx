import React from 'react';
import { ArrowRight, Clapperboard, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuditForm } from '../components/AuditForm';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { useVideoPlayer } from '../components/VideoPlayerModal';
import { VIDEO_FORMATS } from '../data/studioData';
import { heroShowreel, service3dVideos } from '../data/videos';

const PRODUCTION_TIMELINE = [
  {
    week: 'Days 1–3',
    title: 'Creative Treatment & Script',
    detail: 'Hook beats, trope pacing, sound direction, and voiceover script lock.',
  },
  {
    week: 'Days 4–8',
    title: '3D Staging & VFX Build',
    detail: 'Custom hardbound renders, volumetric lighting, atmospheric smoke, and motion design.',
  },
  {
    week: 'Days 9–11',
    title: 'Voiceover & Spatial Mix',
    detail: 'Cast narration recording, orchestral score cues, and broadcast loudness mastering.',
  },
  {
    week: 'Days 12–14',
    title: 'Multi-Format Master Delivery',
    detail: '4K widescreen trailer, 9:16 BookTok/Reels cuts, and Amazon muted gallery loops.',
  },
];

export const VideoStudioPage: React.FC = () => {
  const { openVideo } = useVideoPlayer();

  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero */}
      <section className="studio-hero-ambient border-b border-white/10 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
              Division 03 · Motion &amp; VFX
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.08] mb-6">
              3D Cinematic Video Studio
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8">
              Stop the scroll in under a second. We stage books like theatrical premieres—combining volumetric 3D animation, bespoke VFX, dramatic voiceover casting, and vertical ad cuts built for BookTok, Reels, and Amazon Product Videos.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openVideo(heroShowreel)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#F5C542] text-[#0A0A0A] font-bold text-sm hover:bg-[#EAB308] transition-all gold-glow-btn cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                Play Studio Showreel
              </button>
              <Link
                to="/audit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#14120E] border border-[#D4AF37]/25 text-white font-semibold text-sm hover:border-[#D4AF37]/60 transition-colors whitespace-nowrap"
              >
                Book Production Consult
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => openVideo(heroShowreel)}
              className="group relative w-full aspect-video rounded-2xl overflow-hidden border border-[#D4AF37]/35 hover:border-[#F5C542]/70 shadow-2xl cursor-pointer block text-left transition-colors"
              aria-label={`Play ${heroShowreel.title}`}
            >
              <SafeImage
                src={heroShowreel.thumbnail}
                alt={heroShowreel.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-[#F5C542] text-[#0A0A0A] flex items-center justify-center shadow-[0_0_28px_rgba(245,197,66,0.45)] group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                <span className="font-medium">2026 Studio Showreel</span>
                <span className="text-[#F5C542] tabular-nums">{heroShowreel.duration} · 4K</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Video Format Cards */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
              Production Formats
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              Click any format preview below to open the smart video player and inspect pacing, framing, and lighting treatments.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {VIDEO_FORMATS.map((fmt, idx) => {
              const matchedVideo = service3dVideos[idx] || heroShowreel;
              return (
                <Reveal key={fmt.id} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl studio-card overflow-hidden flex flex-col">
                    <button
                      type="button"
                      onClick={() => openVideo(matchedVideo)}
                      className="group relative aspect-video overflow-hidden bg-black cursor-pointer block"
                      aria-label={`Play ${fmt.title}`}
                    >
                      <SafeImage
                        src={matchedVideo.thumbnail}
                        alt={fmt.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <span className="w-13 h-13 rounded-full bg-black/65 border border-[#D4AF37]/75 text-[#F5C542] flex items-center justify-center group-hover:bg-[#F5C542] group-hover:text-[#0A0A0A] group-hover:scale-110 transition-all">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </div>
                      <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/75 border border-[#D4AF37]/30 text-[11px] font-semibold text-[#F5C542] tabular-nums">
                        {matchedVideo.duration}
                      </span>
                    </button>
                    <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <p className="text-xs text-[#D4AF37] font-medium mb-2">
                          {fmt.aspect} · {fmt.duration}
                        </p>
                        <h3 className="font-serif text-2xl text-white font-semibold mb-2">
                          {fmt.title}
                        </h3>
                        <p className="text-sm text-gray-400 leading-relaxed">
                          {fmt.description}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-4 text-xs">
                        <p className="text-gray-500">
                          Best for: <span className="text-gray-300">{fmt.useCase}</span>
                        </p>
                        <button
                          type="button"
                          onClick={() => openVideo(matchedVideo)}
                          className="text-[#F5C542] font-semibold hover:text-white transition-colors whitespace-nowrap cursor-pointer shrink-0"
                        >
                          Play Preview
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Production Timeline */}
      <section className="py-20 bg-[#0E0D0B] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex items-center gap-3 mb-10">
            <Clapperboard className="w-6 h-6 text-[#D4AF37]" />
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold">
              14-Day Studio Production Timeline
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTION_TIMELINE.map((phase, idx) => (
              <Reveal key={phase.week} delay={idx * 0.05}>
                <div className="h-full rounded-2xl studio-card studio-radial-top p-6">
                  <p className="text-xs font-semibold text-[#D4AF37] mb-3 tabular-nums">
                    {phase.week}
                  </p>
                  <h3 className="font-serif text-xl text-white font-semibold mb-2">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{phase.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF37] hover:text-white transition-colors"
            >
              Browse Full 3D Showroom <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0C0B09]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AuditForm
            title="Start With a Free Storefront & Trailer Strategy Brief"
            subtitle="Tell us your title and release window—we’ll map the exact video assets and hooks built to convert your genre."
          />
        </div>
      </section>
    </div>
  );
};
