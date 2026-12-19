import React from 'react';
import { ArrowRight, Check, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { DIVISIONS, STUDIO_IMAGES } from '../data/studioData';

const PHILOSOPHY = [
  {
    number: '01',
    title: 'Precision Over Noise',
    detail:
      'We don’t sell vanity impressions or inflated ad spend. Every word, category placement, and A+ visual module earns its space through measurable reader intent.',
  },
  {
    number: '02',
    title: 'Cinema-Grade Respect for Stories',
    detail:
      'Books deserve the visual gravity of theatrical film releases. Our designers, VFX artists, and editors treat every independent title like a flagship studio launch.',
  },
  {
    number: '03',
    title: 'Author Ownership Always',
    detail:
      'Our strict No-KDP-Password Guarantee ensures you keep complete sovereignty over your accounts, royalties, metadata, and intellectual property rights.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero */}
      <section className="studio-hero-ambient border-b border-white/10 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37] mb-4">
              MARKET · PRODUCE · PUBLISH · INSPIRE
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.08] mb-6">
              Built for the Authors Shaping 2026 Publishing.
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8">
              NathechStudio bridges two worlds that rarely speak the same language: rigorous Amazon AI search engineering and prestige Hollywood-grade creative production.
            </p>
            <Link
              to="/audit"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm hover:bg-[#F5C542] transition-all gold-glow-btn whitespace-nowrap"
            >
              Work With Our Studio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-white/12 shadow-2xl">
              <SafeImage
                src={STUDIO_IMAGES.heroStudio}
                alt="NathechStudio production desk"
                className="w-full aspect-video object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Pillar Credentials */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
              Four-Pillar Studio Credentials
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              Every engagement draws from senior specialists spanning algorithmic SEO, conversion copywriting, 3D visual effects, and adaptation packaging.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DIVISIONS.map((div, idx) => (
              <Reveal key={div.id} delay={idx * 0.05}>
                <div className="h-full rounded-2xl studio-card studio-radial-top p-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#D4AF37] font-semibold mb-2 tabular-nums">
                      Pillar {div.number} · {div.turnaround}
                    </p>
                    <h3 className="font-serif text-2xl text-white font-semibold mb-2">
                      {div.fullTitle}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-4">
                      {div.description}
                    </p>
                  </div>
                  <p className="flex items-center gap-2 text-sm text-white font-medium pt-4 border-t border-white/10">
                    <Check className="w-4 h-4 text-[#D4AF37]" />
                    {div.metric}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="py-20 bg-[#0E0D0B] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
              Studio Philosophy
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PHILOSOPHY.map((p, idx) => (
              <Reveal key={p.number} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-[#14120E] border border-white/8 p-7">
                  <span className="font-serif text-3xl text-[#D4AF37] font-semibold block mb-4 tabular-nums">
                    {p.number}
                  </span>
                  <h3 className="font-serif text-xl text-white font-semibold mb-3">
                    {p.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{p.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Mail className="w-7 h-7 text-[#D4AF37] mx-auto mb-4" />
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-4">
            Speak Directly With NathechStudio
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            For full-stack book launch inquiries, agency partnerships, or studio adaptation briefs, reach any desk below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8">
            <a
              href="mailto:nathan@nathechstudio.com"
              className="px-6 py-3 rounded-lg bg-[#14120E] border border-[#D4AF37]/45 text-[#F5C542] font-medium text-sm hover:bg-[#D4AF37]/10 transition-colors"
            >
              nathan@nathechstudio.com
            </a>
            <a
              href="mailto:contact@nathechstudio.com"
              className="px-6 py-3 rounded-lg bg-[#14120E] border border-[#D4AF37]/35 text-[#D4AF37] font-medium text-sm hover:bg-[#D4AF37]/10 transition-colors"
            >
              contact@nathechstudio.com
            </a>
            <a
              href="mailto:info@nathechstudio.com"
              className="px-6 py-3 rounded-lg bg-[#14120E] border border-white/15 text-white font-medium text-sm hover:border-[#D4AF37]/40 transition-colors"
            >
              info@nathechstudio.com
            </a>
          </div>
          <Link
            to="/audit"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm hover:bg-[#F5C542] transition-all gold-glow-btn"
          >
            Claim Your Free 3-Point Audit <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
