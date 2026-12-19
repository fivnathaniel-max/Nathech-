import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, Mail, Play } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { useShowreel } from '../components/ShowreelModal';
import { PITCH_DECK_SLIDES, STUDIO_IMAGES } from '../data/studioData';

const IP_SLATE = [
  {
    title: 'The Last Crown',
    format: 'Limited Series · 8 × 55 min',
    genre: 'Dark Political Fantasy',
    logline:
      'An exiled prince returns to a fracturing capital only to be chosen by an obsidian crown that marks him for assassination by every noble house—including the woman he still loves.',
    comps: 'House of the Dragon × Succession',
    image: STUDIO_IMAGES.lastCrown,
  },
  {
    title: 'The Glass Protocol',
    format: 'Prestige Thriller · 6 × 50 min',
    genre: 'Neo-Noir Tech Espionage',
    logline:
      'When a Zurich cyber auditor discovers her own murder timestamped seventy-two hours in advance, she must outrun an omniscient surveillance grid to expose the truth.',
    comps: 'Mr. Robot × Slow Horses',
    image: STUDIO_IMAGES.glassProtocol,
  },
  {
    title: 'Ash & Ivory',
    format: 'Feature Film · 118 min',
    genre: 'Historical Prestige Drama',
    logline:
      'In 1784 Naples, a disgraced sculptor accepts a midnight commission to carve the city’s missing heir—uncovering a royal cover-up that could ignite revolution.',
    comps: 'Portrait of a Lady on Fire × Amadeus',
    image: STUDIO_IMAGES.ashAndIvory,
  },
];

export const FilmPrHubPage: React.FC = () => {
  const { openShowreel } = useShowreel();
  const [selectedSlide, setSelectedSlide] = useState(0);
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState('');

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!orgName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setFormError('Please enter your name/company, a valid email, and inquiry details.');
      return;
    }
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 600);
  };

  const activeSlide = PITCH_DECK_SLIDES[selectedSlide];

  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero */}
      <section className="relative overflow-hidden studio-hero-ambient border-b border-white/10 py-20 md:py-28">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <SafeImage
            src={STUDIO_IMAGES.filmPitchFrame}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/60" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
              For Studios, Producers &amp; Literary Agents
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.08] mb-6">
              Film &amp; PR Hub
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8">
              Curated adaptational IP packaged with 12–15 slide studio pitch decks, theatrical mood reels, clean chain-of-title notes, and direct rights representation contact.
            </p>
            <button
              type="button"
              onClick={() => openShowreel('sr-4')}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm hover:bg-[#F5C542] transition-all gold-glow-btn cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              Watch Adaptation Lookbook Reel
            </button>
          </div>
        </div>
      </section>

      {/* Adaptational IP Slate */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
              Featured Adaptational IP Slate
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              High-concept literary properties with built-in Amazon audience validation and complete executive lookbooks available upon request.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IP_SLATE.map((ip, idx) => (
              <Reveal key={ip.title} delay={idx * 0.06}>
                <article className="h-full rounded-2xl studio-card overflow-hidden flex flex-col">
                  <div className="aspect-[3/4] relative overflow-hidden bg-black">
                    <SafeImage
                      src={ip.image}
                      alt={ip.title}
                      className="w-full h-full object-cover"
                      fallbackTitle={ip.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14120E] via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5">
                      <p className="text-xs text-[#D4AF37] font-medium">{ip.format}</p>
                      <h3 className="font-serif text-2xl text-white font-semibold mt-0.5">
                        {ip.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-sm text-gray-300 leading-relaxed">{ip.logline}</p>
                    <div className="pt-4 border-t border-white/10 text-xs space-y-1">
                      <p className="text-gray-500">
                        Genre: <span className="text-gray-300">{ip.genre}</span>
                      </p>
                      <p className="text-gray-500">
                        Comps: <span className="text-[#D4AF37]">{ip.comps}</span>
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Pitch Deck Slide Strip */}
      <section className="py-20 bg-[#0E0D0B] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
              Interactive Pitch Deck Slide Preview
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              Select any slide below to inspect how NathechStudio structures theatrical decks for streaming executives and producers.
            </p>
          </Reveal>

          {/* Active Slide Preview Card */}
          <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/30 bg-[#12100C] grid grid-cols-1 lg:grid-cols-12 mb-6">
            <div className="lg:col-span-6 relative aspect-video lg:aspect-auto min-h-[240px]">
              <SafeImage
                src={
                  selectedSlide % 2 === 0
                    ? STUDIO_IMAGES.filmPitchFrame
                    : STUDIO_IMAGES.trailerStage
                }
                alt={`Slide ${activeSlide.number}: ${activeSlide.title}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
              <span className="absolute top-4 left-4 text-xs font-semibold text-[#D4AF37] tabular-nums">
                Slide {activeSlide.number} of 08 (Sample Excerpt)
              </span>
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-3">
                {activeSlide.focus}
              </p>
              <h3 className="font-serif text-3xl text-white font-semibold mb-4">
                {activeSlide.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-6">
                {activeSlide.note}
              </p>
              <p className="text-xs text-gray-500">
                Full 12–15 slide executive PDF packets are available strictly to verified agencies, producers, and studios.
              </p>
            </div>
          </div>

          {/* Slide Selector Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {PITCH_DECK_SLIDES.map((s, idx) => (
              <button
                key={s.number}
                type="button"
                onClick={() => setSelectedSlide(idx)}
                className={`rounded-lg p-3 text-left transition-all cursor-pointer border ${
                  idx === selectedSlide
                    ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white'
                    : 'bg-[#14120E] border-white/10 text-gray-400 hover:border-white/25 hover:text-white'
                }`}
              >
                <span className="block text-[11px] font-semibold text-[#D4AF37] tabular-nums mb-1">
                  {s.number}
                </span>
                <span className="block text-xs font-medium truncate">{s.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Direct Inquiry Form */}
      <section className="py-20 bg-[#0C0B09]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#14120E] border border-[#D4AF37]/25 p-7 sm:p-10 md:p-12 studio-radial-top">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <p className="inline-flex flex-wrap items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-3">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>nathan@nathechstudio.com</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>contact@nathechstudio.com</span>
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
                Direct Studio &amp; Rights Inquiry
              </h2>
              <p className="text-sm sm:text-base text-gray-400">
                Request full executive PDF pitch decks, author EPKs, or schedule an adaptation briefing with our packaging desk.
              </p>
            </div>

            {sent ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto" />
                <h3 className="font-serif text-2xl text-white font-semibold">
                  Inquiry Dispatched
                </h3>
                <p className="text-sm text-gray-300 max-w-md mx-auto">
                  Our Film &amp; Rights desk received your message and will respond from contact@nathechstudio.com within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setOrgName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="text-sm font-medium text-[#D4AF37] hover:text-white cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquiry} noValidate className="space-y-4 max-w-2xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="Name & Studio / Agency"
                    aria-label="Name and Studio or Agency"
                    className="w-full rounded-lg bg-[#0E0D0A] border border-white/12 focus:border-[#D4AF37] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work Email"
                    aria-label="Work Email"
                    className="w-full rounded-lg bg-[#0E0D0A] border border-white/12 focus:border-[#D4AF37] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none"
                  />
                </div>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us which IP title, pitch deck, or rights package you would like to review..."
                  aria-label="Inquiry message"
                  className="w-full rounded-lg bg-[#0E0D0A] border border-white/12 focus:border-[#D4AF37] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none resize-y"
                />
                {formError && (
                  <p className="text-sm text-red-400" role="alert">
                    {formError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm hover:bg-[#F5C542] transition-all gold-glow-btn cursor-pointer disabled:opacity-60"
                >
                  {sending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Sending Inquiry...
                    </>
                  ) : (
                    <>
                      Request Executive Deck <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
