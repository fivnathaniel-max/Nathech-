import React from 'react';
import { ArrowRight, Check, Film, FileText, Megaphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuditForm } from '../components/AuditForm';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { PITCH_DECK_SLIDES, STUDIO_IMAGES } from '../data/studioData';

export const FilmPrServicePage: React.FC = () => {
  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero */}
      <section className="studio-hero-ambient border-b border-white/10 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
              Division 04 · IP &amp; Press Packaging
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.08] mb-6">
              Film Adaptation &amp; Author PR
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8">
              Development executives rarely read a 350-page manuscript cold. We distill your novel into a theatrical 12–15 slide studio pitch deck, concise literary treatment, and media-ready Author EPK designed to win meetings across streaming, film, and literary agencies.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/film-pr"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm hover:bg-[#F5C542] transition-all gold-glow-btn whitespace-nowrap"
              >
                Open Film &amp; PR Hub
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/audit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#14120E] border border-white/15 text-white font-semibold text-sm hover:border-[#D4AF37]/50 transition-colors whitespace-nowrap"
              >
                Evaluate My Book’s IP Potential
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl">
              <SafeImage
                src={STUDIO_IMAGES.filmPitchFrame}
                alt="Anamorphic Film Pitch Deck Visual Frame"
                className="w-full aspect-video object-cover"
              />
              <div className="bg-[#14120E] px-5 py-4 border-t border-white/10">
                <p className="text-xs text-[#D4AF37] font-semibold">
                  Sample Lookbook Frame · Limited Series Deck
                </p>
                <p className="text-sm text-gray-300 mt-1">
                  Tonal palette, cinematography reference, and atmospheric pitch positioning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Film,
              title: '12–15 Slide Studio Pitch Decks',
              text: 'Structured like Hollywood agency submissions—logline, tonal mood board, comp-title box office mapping, pilot act structure, and season engine.',
            },
            {
              icon: FileText,
              title: 'Literary Treatments',
              text: 'Sharp 6–10 page narrative blueprints translating internal prose into visual scenes, character arcs, and episodic tension.',
            },
            {
              icon: Megaphone,
              title: 'Author EPK & Media PR Kits',
              text: 'Press-ready biography, high-resolution headshot framing, pre-written interview angles, podcast pitch sheets, and trade outlet outreach lists.',
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl studio-card studio-radial-top p-7">
                  <Icon className="w-6 h-6 text-[#D4AF37] mb-5" />
                  <h2 className="font-serif text-2xl text-white font-semibold mb-3">
                    {item.title}
                  </h2>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Deck Blueprint Grid */}
      <section className="py-20 bg-[#0E0D0B] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
              Inside a NathechStudio Pitch Deck Architecture
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              Every deck follows the narrative rhythm streaming executives expect in under five minutes of review.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PITCH_DECK_SLIDES.map((slide, idx) => (
              <Reveal key={slide.number} delay={idx * 0.04}>
                <div className="h-full rounded-xl bg-[#14120E] border border-white/8 hover:border-[#D4AF37]/35 transition-colors p-5">
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-semibold text-[#D4AF37] tabular-nums">
                      Slide {slide.number}
                    </span>
                    <span className="text-gray-500">{slide.focus}</span>
                  </div>
                  <h3 className="font-serif text-lg text-white font-semibold mb-2">
                    {slide.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{slide.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PR Outreach Strategy */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#12100C] border border-[#D4AF37]/25 p-8 sm:p-10 studio-radial-top">
            <h2 className="font-serif text-3xl text-white font-semibold mb-6">
              Media Outreach &amp; Rights Readiness
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-200">
              {[
                'Executive-ready PDF + widescreen presentation exports',
                'Targeted literary agent & producer query positioning',
                'Podcast, BookTok press, and trade media pitch sheets',
                'Verified comp-title audience demand briefs',
                'One-sheet IP summary for film markets and festivals',
                'Clean rights chain checklist prepared for option discussions',
              ].map((line) => (
                <div key={line} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0C0B09]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AuditForm
            title="Package Your Book Beyond Amazon"
            subtitle="Request a complimentary evaluation covering both your Amazon storefront and film-adaptation packaging angle."
          />
        </div>
      </section>
    </div>
  );
};
