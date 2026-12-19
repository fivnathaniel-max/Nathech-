import React from 'react';
import { ArrowRight, Check, Cpu, Search, Layers, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuditForm } from '../components/AuditForm';
import { Reveal } from '../components/Reveal';

const CATEGORY_MATRIX = [
  { slot: 'Primary BISAC Node', focus: 'Exact Sub-Genre Velocity', target: 'Top-20 reachable tier' },
  { slot: 'Secondary Crossover', focus: 'Adjacent Reader Persona', target: 'Comp-author adjacency' },
  { slot: 'Hidden KDP Ghost Path 1', focus: 'Trope-Specific Browsing', target: 'High conversion niche' },
  { slot: 'Hidden KDP Ghost Path 2', focus: 'Format & Mood Tagging', target: 'Rufus recommendation pool' },
  { slot: 'Backend Intent Phrases', focus: 'COSMO Relationship Verbs', target: '7 non-redundant clusters' },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Algorithmic Baseline Scan',
    detail:
      'We inspect how Rufus AI currently summarizes your book, which entities are missing, and where your title drops out of conversational prompts.',
  },
  {
    step: '02',
    title: 'Title & Subtitle Semantic Engineering',
    detail:
      'We refine subtitle phrasing and positioning hooks so both human buyers and LLM-powered search instantly grasp genre, stakes, and tone.',
  },
  {
    step: '03',
    title: 'Secret Category & COSMO Matrix',
    detail:
      'We map your book into high-velocity low-noise KDP browse paths paired with seven clean backend intent phrases built for 2026 indexing.',
  },
  {
    step: '04',
    title: 'Copy-Paste Implementation Brief',
    detail:
      'You receive a clean launch sheet with exact field labels—no KDP password required—ready to update inside your dashboard in 15 minutes.',
  },
];

const DELIVERABLES = [
  'Complete Rufus & COSMO readability audit and entity gap report',
  'Title & subtitle conversion-tested engineering recommendations',
  '7 non-overlapping backend KDP keyword clusters (49-character tuned)',
  '10 verified KDP category & secret browse path placements',
  'Competitive comp-title positioning map (top 10 category leaders)',
  'Zero-risk copy-paste deployment playbook with update checklist',
];

export const AiSeoPage: React.FC = () => {
  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero */}
      <section className="studio-hero-ambient border-b border-white/10 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
              Division 01 · Search Architecture
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.08] mb-6">
              2026 AI &amp; Search Engine Architecture
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8">
              Keyword stuffing is dead. Amazon’s Rufus AI and COSMO intent graph rank books based on semantic clarity, reader persona fit, and conversational relevance. We engineer your metadata so algorithms recommend your title first.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/audit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm hover:bg-[#F5C542] transition-all gold-glow-btn whitespace-nowrap"
              >
                Request Free AI SEO Audit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/rufus-cosmo-lab"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#14120E] border border-white/15 text-white font-semibold text-sm hover:border-[#D4AF37]/50 transition-colors whitespace-nowrap"
              >
                Visit Rufus &amp; COSMO Lab
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Cpu,
                title: 'Rufus AI Readability',
                text: 'When readers ask Amazon “Find me a dark political fantasy with a morally grey heir,” Rufus synthesizes titles whose structured copy clearly answers that prompt.',
              },
              {
                icon: Search,
                title: 'COSMO Intent Graphs',
                text: 'We align your book’s metadata to the relationship nodes COSMO prioritizes: mood, setting, reading occasion, emotional payoff, and comparable titles.',
              },
              {
                icon: Target,
                title: 'Title & Subtitle Engineering',
                text: 'Balanced hooks that preserve artistic voice while injecting high-velocity genre clarity for immediate click-through and algorithmic indexing.',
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
        </div>
      </section>

      {/* Secret Category Matrix */}
      <section className="py-20 bg-[#0E0D0B] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
              KDP Secret Category Matrix
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              Most authors park in overcrowded broad shelves. Our matrix pairs reachable velocity categories with semantic ghost nodes that feed Amazon’s recommendation carousels.
            </p>
          </Reveal>

          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#14120E]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-400">
                    <th className="py-4 px-6 font-semibold">Placement Layer</th>
                    <th className="py-4 px-6 font-semibold">Optimization Focus</th>
                    <th className="py-4 px-6 font-semibold">Strategic Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8 text-sm">
                  {CATEGORY_MATRIX.map((row) => (
                    <tr key={row.slot} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-6 font-medium text-white whitespace-nowrap">
                        {row.slot}
                      </td>
                      <td className="py-4 px-6 text-gray-300">{row.focus}</td>
                      <td className="py-4 px-6 text-[#D4AF37] whitespace-nowrap">
                        {row.target}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow & Deliverables */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-2">
              Step-by-Step Workflow
            </h2>
            <div className="space-y-4">
              {WORKFLOW_STEPS.map((w) => (
                <Reveal key={w.step}>
                  <div className="flex gap-5 rounded-xl bg-[#14120E] border border-white/8 p-5">
                    <span className="font-serif text-2xl font-semibold text-[#D4AF37] tabular-nums shrink-0">
                      {w.step}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-white font-semibold mb-1.5">
                        {w.title}
                      </h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{w.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#12100C] border border-[#D4AF37]/25 p-7 sm:p-8 studio-radial-top sticky top-24">
              <div className="flex items-center gap-3 mb-5">
                <Layers className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-serif text-2xl text-white font-semibold">
                  Deliverables Checklist
                </h3>
              </div>
              <ul className="space-y-3.5 mb-8">
                {DELIVERABLES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-200">
                    <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-400 mb-5">
                Typical turnaround: <span className="text-white font-medium">7 business days</span> · Delivered as a zero-risk paste-ready kit.
              </p>
              <Link
                to="/audit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm hover:bg-[#F5C542] transition-colors"
              >
                Start With a Free Audit <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Audit Section */}
      <section className="py-20 bg-[#0C0B09]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AuditForm
            title="Audit Your Book’s 2026 AI Search Visibility"
            subtitle="Find out exactly where Rufus AI and COSMO are missing your book—delivered within 48 hours."
          />
        </div>
      </section>
    </div>
  );
};
