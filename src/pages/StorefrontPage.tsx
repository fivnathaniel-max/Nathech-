import React from 'react';
import { ArrowRight, Check, Code2, Eye, Layers, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuditForm } from '../components/AuditForm';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { STUDIO_IMAGES } from '../data/studioData';

const APLUS_MODULES = [
  {
    code: 'Module 01',
    title: 'Widescreen Atmosphere Banner',
    altText: 'Dark political fantasy novel banner featuring obsidian crown and court intrigue mood art',
    image: STUDIO_IMAGES.lastCrown,
    role: 'Immediate emotional anchor above the product description fold.',
  },
  {
    code: 'Module 02',
    title: 'World & Atmosphere Showcase',
    altText: 'Neo-noir corporate thriller skyline artwork for Amazon A+ Content carousel',
    image: STUDIO_IMAGES.glassProtocol,
    role: 'Deepens genre immersion and signals production quality.',
  },
  {
    code: 'Module 03',
    title: 'Collector Edition & Series Grid',
    altText: 'Prestige historical drama ivory sculpture key art for hardcover edition callout',
    image: STUDIO_IMAGES.ashAndIvory,
    role: 'Cross-sells box sets, audiobooks, and read-through volume.',
  },
];

const CHECKLIST = [
  'HTML-formatted blurb with bold hook, white-space cadence, and punchy closing CTA',
  'Structured trope footer mapped to high-converting reader searches',
  'Editorial review sourcing framework & Author Central layout',
  '5–7 custom desktop + mobile-responsive Amazon A+ Content modules',
  'Hidden 100-character natural-language alt-text written for every uploaded image',
  'Ready-to-paste KDP & Author Central deployment guide (no password needed)',
];

export const StorefrontPage: React.FC = () => {
  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero */}
      <section className="studio-hero-ambient border-b border-white/10 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
              Division 02 · Retail Conversion
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.08] mb-6">
              High-Conversion Storefront Engineering
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8">
              Traffic without conversion burns ad budgets. We transform bare Amazon product pages into persuasive retail flagships—pairing scannable HTML blurbs, trope architecture, editorial authority quotes, and indexed A+ Content modules.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/audit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm hover:bg-[#F5C542] transition-all gold-glow-btn whitespace-nowrap"
              >
                Audit My Storefront Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#14120E] border border-white/15 text-white font-semibold text-sm hover:border-[#D4AF37]/50 transition-colors whitespace-nowrap"
              >
                See Before &amp; After Cases
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HTML Blurb Formatting Showcase */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <Code2 className="w-6 h-6 text-[#D4AF37]" />
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold">
              HTML Blurb Formatting &amp; Trope Footers
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              Amazon readers skim in three seconds. Unbroken blocks of plot summary lose them immediately. Our copy engineers write sharp narrative hooks paired with KDP-safe HTML tags and explicit trope signposts.
            </p>
            <div className="pt-2 space-y-3">
              {[
                { icon: Eye, label: '3-Second Bold Hook', desc: 'Headline stakes visible before clicking Read More.' },
                { icon: Quote, label: 'Editorial Authority Quotes', desc: 'Curated pull-quotes reinforcing prestige and genre tone.' },
                { icon: Layers, label: 'Structured Trope Footer', desc: 'Clean reader cues feeding both human buyers and Rufus Q&A.' },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.label} className="flex items-start gap-3">
                    <Icon className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-white">{b.label}</p>
                      <p className="text-xs text-gray-400">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="rounded-2xl bg-[#14120E] border border-[#D4AF37]/25 p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
                  <span className="text-[#D4AF37] font-semibold uppercase tracking-wider">
                    Live Rendered Preview
                  </span>
                  <span className="text-gray-500">KDP-Safe HTML Markup</span>
                </div>

                <div className="space-y-4 text-sm sm:text-base">
                  <p className="font-serif text-xl sm:text-2xl text-white font-semibold">
                    One throne. Seven heirs. Zero mercy.
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    Exiled for a murder he didn’t commit, <strong className="text-white">Prince Adrian</strong> returns to a crumbling capital ruled by velvet daggers and ash.
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    When the obsidian crown chooses him by blood, every noble house declares him a traitor—and his deadliest rival wears the face of the woman he swore to save.
                  </p>
                  <p className="text-xs sm:text-sm italic text-amber-200 py-3 border-y border-[#D4AF37]/20">
                    “Razor-sharp palace intrigue with the cinematic scale of prestige television.” — Meridian Literary Review
                  </p>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-gray-400 mb-1.5">
                      Perfect for readers who love:
                    </p>
                    <p className="text-xs sm:text-sm text-[#D4AF37] font-medium">
                      Enemies to Lovers · Morally Grey Heir · Forbidden Crown · High-Stakes Court Intrigue
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* A+ Content Mockups with Hidden Alt-Text SEO */}
      <section className="py-20 bg-[#0E0D0B] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
              Custom A+ Content + Hidden Alt-Text SEO
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              Every visual module doubles as a silent conversion closer and an indexed semantic asset—carrying carefully drafted 100-character alt-text strings under the hood.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {APLUS_MODULES.map((mod, idx) => (
              <Reveal key={mod.code} delay={idx * 0.06}>
                <div className="h-full rounded-2xl studio-card overflow-hidden flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden bg-black relative">
                    <SafeImage
                      src={mod.image}
                      alt={mod.altText}
                      className="w-full h-full object-cover"
                      fallbackTitle={mod.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14120E] via-transparent to-transparent" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-xs text-[#D4AF37] font-semibold mb-1">{mod.code}</p>
                      <h3 className="font-serif text-xl text-white font-semibold mb-2">
                        {mod.title}
                      </h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{mod.role}</p>
                    </div>
                    <div className="rounded-lg bg-[#0C0B09] border border-white/8 p-3">
                      <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">
                        Hidden Alt-Text String
                      </p>
                      <p className="text-xs text-gray-300 font-mono leading-relaxed">
                        {mod.altText}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion Checklist */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#12100C] border border-[#D4AF37]/25 p-8 sm:p-10 studio-radial-top">
            <h2 className="font-serif text-3xl text-white font-semibold mb-6">
              Storefront Conversion Checklist
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CHECKLIST.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-gray-200">
                  <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{item}</span>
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
            title="Find Every Leak in Your Amazon Storefront"
            subtitle="Submit your book link for a complimentary 3-point conversion, blurb, and A+ Content review."
          />
        </div>
      </section>
    </div>
  );
};
