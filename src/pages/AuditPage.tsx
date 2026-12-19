import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Lock, ShieldCheck, EyeOff } from 'lucide-react';
import { AuditForm } from '../components/AuditForm';
import { Reveal } from '../components/Reveal';
import { AUDIT_FAQS } from '../data/studioData';

const AUDIT_POINTS = [
  {
    number: '01',
    title: 'Rufus & COSMO Readability',
    detail:
      'We inspect how Amazon’s 2026 conversational search engines interpret your title, subtitle, categories, and hidden backend intent clusters.',
  },
  {
    number: '02',
    title: 'Storefront Conversion Leaks',
    detail:
      'Line-by-line review of your blurb hook, trope footer clarity, editorial authority quotes, and A+ Content desktop/mobile layout gaps.',
  },
  {
    number: '03',
    title: 'Visual & IP Positioning',
    detail:
      'Side-by-side benchmark against top-10 category leaders highlighting immediate thumbnail, 3D video, and adaptation packaging opportunities.',
  },
];

export const AuditPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero + Form */}
      <section className="studio-hero-ambient border-b border-white/10 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
              Complimentary 48-Hour Diagnostic
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.08] mb-5">
              Free 3-Point Rufus &amp; Storefront Audit
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Before investing in ads or production, discover the exact algorithmic, conversion, and visual gaps holding your book back on Amazon in 2026.
            </p>
          </div>

          {/* 3-Point Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {AUDIT_POINTS.map((pt, idx) => (
              <Reveal key={pt.number} delay={idx * 0.05}>
                <div className="h-full rounded-2xl studio-card studio-radial-top p-6">
                  <span className="text-xs font-semibold text-[#D4AF37] tabular-nums block mb-2">
                    Point {pt.number}
                  </span>
                  <h2 className="font-serif text-xl text-white font-semibold mb-2">
                    {pt.title}
                  </h2>
                  <p className="text-sm text-gray-400 leading-relaxed">{pt.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Main Form */}
          <div className="max-w-4xl mx-auto">
            <AuditForm
              title="Claim Your Free 3-Point Audit"
              subtitle="Zero obligation, zero login credentials. Reviewed manually by our senior strategy desk and emailed within 48 business hours."
            />
          </div>

          {/* No-KDP-Password Guarantee Strip */}
          <div className="max-w-4xl mx-auto mt-8 rounded-xl bg-[#12100C] border border-[#D4AF37]/25 px-6 py-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-gray-200">
            <span className="inline-flex items-center gap-2 font-medium">
              <Lock className="w-4 h-4 text-[#D4AF37]" /> No Password Required
            </span>
            <span className="inline-flex items-center gap-2 font-medium">
              <EyeOff className="w-4 h-4 text-[#D4AF37]" /> No Account Access
            </span>
            <span className="inline-flex items-center gap-2 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> 100% Zero Risk
            </span>
          </div>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="py-16 border-b border-white/10 bg-[#0E0D0B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-300">
            {[
              'Manually audited by real Amazon AI & conversion strategists',
              'Delivered as a concise PDF brief with prioritized quick wins',
              'Keep and implement every recommendation on your own—zero pressure',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-gray-400">
              Clear answers about our diagnostic process, timelines, and account safety.
            </p>
          </Reveal>

          <div className="space-y-3">
            {AUDIT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-xl border transition-colors ${
                    isOpen
                      ? 'bg-[#14120E] border-[#D4AF37]/40'
                      : 'bg-[#12100D] border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-serif text-lg text-white font-medium">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-gray-300 leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
