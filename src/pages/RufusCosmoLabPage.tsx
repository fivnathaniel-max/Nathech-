import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Cpu, Search, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuditForm } from '../components/AuditForm';
import { Reveal } from '../components/Reveal';
import { RUFUS_COMPARISON } from '../data/studioData';

const QUERY_EXAMPLES = [
  {
    prompt:
      '“Recommend a dark political fantasy with a morally grey heir, court betrayal, and slow-burn enemies-to-lovers tension.”',
    legacyMatch: 'Not surfaced — missing relationship tokens & trope tags',
    cosmoMatch: 'Surfaced #1 — matched 4/4 entity nodes + editorial hook',
  },
  {
    prompt:
      '“Fast-paced cyber espionage thriller set in Europe with a 72-hour countdown like Jason Bourne meets Silicon Valley.”',
    legacyMatch: 'Buried on page 6 — broad “suspense” category dilution',
    cosmoMatch: 'Featured in Rufus Carousel — matched setting, pace & comp tone',
  },
  {
    prompt:
      '“Atmospheric historical mystery set in 18th-century Italy for book club readers who loved fine-art intrigue.”',
    legacyMatch: 'Missed — no book-club or period mood anchors in A+ alt-text',
    cosmoMatch: 'Surfaced in Top 3 — aligned blurb, trope footer & A+ captions',
  },
];

export const RufusCosmoLabPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'legacy' | 'cosmo'>('cosmo');
  const current = RUFUS_COMPARISON[activeTab];

  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero */}
      <section className="studio-hero-ambient border-b border-white/10 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
              Technical Authority Hub
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.08] mb-6">
              The 2026 Rufus &amp; COSMO Lab
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8">
              Amazon no longer matches readers to books through static string matching alone. Rufus AI synthesizes conversational answers powered by the COSMO common-sense intent graph—indexing why a reader buys, not just what word they typed.
            </p>
            <Link
              to="/audit"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm hover:bg-[#F5C542] transition-all gold-glow-btn whitespace-nowrap"
            >
              Test Your Book’s Readability Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Comparison Tabs */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-2">
                Legacy Keywords vs. 2026 COSMO Intent
              </h2>
              <p className="text-sm sm:text-base text-gray-400">
                Toggle between outdated 2021 listing habits and NathechStudio semantic engineering.
              </p>
            </div>

            <div className="inline-flex items-center p-1 rounded-lg bg-[#14120E] border border-white/10 shrink-0 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setActiveTab('legacy')}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'legacy'
                    ? 'bg-[#EF4444]/20 text-red-300 border border-[#EF4444]/40'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Legacy Keywords
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('cosmo')}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'cosmo'
                    ? 'bg-[#D4AF37] text-[#0A0A0A]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                2026 COSMO Intent
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className={`rounded-2xl border p-6 sm:p-8 ${
                activeTab === 'cosmo'
                  ? 'bg-[#12100C] border-[#D4AF37]/35'
                  : 'bg-[#161414] border-[#EF4444]/30'
              }`}
            >
              <div className="flex items-start gap-3 mb-6 pb-5 border-b border-white/10">
                {activeTab === 'cosmo' ? (
                  <CheckCircle2 className="w-6 h-6 text-[#D4AF37] shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-[#EF4444] shrink-0 mt-0.5" />
                )}
                <div>
                  <h3 className="font-serif text-2xl text-white font-semibold mb-1">
                    {current.label}
                  </h3>
                  <p className="text-sm text-gray-300">{current.summary}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {current.rows.map((row) => (
                  <div
                    key={row.field}
                    className="rounded-xl bg-[#0C0B09] border border-white/8 p-5 space-y-2"
                  >
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        activeTab === 'cosmo' ? 'text-[#D4AF37]' : 'text-red-400'
                      }`}
                    >
                      {row.field}
                    </p>
                    <p className="text-sm text-white font-medium leading-relaxed">
                      {row.value}
                    </p>
                    <p className="text-xs text-gray-400 leading-relaxed">{row.issue}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Conversational Query Breakdown */}
      <section className="py-20 bg-[#0E0D0B] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
              Sample Conversational Readability Breakdown
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              How real buyer prompts behave on Amazon Rufus before and after NathechStudio semantic restructuring.
            </p>
          </Reveal>

          <div className="space-y-5">
            {QUERY_EXAMPLES.map((q, idx) => (
              <Reveal key={idx} delay={idx * 0.05}>
                <div className="rounded-2xl bg-[#14120E] border border-white/10 p-6 sm:p-7 space-y-4">
                  <div className="flex items-start gap-3">
                    <Search className="w-5 h-5 text-[#D4AF37] shrink-0 mt-1" />
                    <p className="font-serif text-lg sm:text-xl text-white leading-snug">
                      {q.prompt}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-white/8 text-sm">
                    <div className="rounded-lg bg-[#1A1414] border border-[#EF4444]/25 p-3.5 text-red-200/90">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#EF4444] mb-1">
                        Legacy Listing
                      </span>
                      {q.legacyMatch}
                    </div>
                    <div className="rounded-lg bg-[#19150A] border border-[#D4AF37]/30 p-3.5 text-amber-100">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37] mb-1">
                        NathechStudio COSMO Architecture
                      </span>
                      {q.cosmoMatch}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0C0B09]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 text-xs text-[#D4AF37] uppercase tracking-widest mb-4">
            <Cpu className="w-4 h-4" /> Manual Senior Strategy Review
          </div>
          <AuditForm
            title="Get Your Book’s Rufus & COSMO Diagnostic"
            subtitle="We check your live metadata against 2026 conversational query patterns and return a prioritized fix brief within 48 hours."
          />
        </div>
      </section>
    </div>
  );
};
