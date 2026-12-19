import React, { useState } from 'react';
import { CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';

interface AuditFormProps {
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  compact?: boolean;
}

interface SubmittedData {
  name: string;
  email: string;
  bookRef: string;
  submittedAt: string;
}

const STORAGE_KEY = 'nathechstudio_audit_submissions';

export const AuditForm: React.FC<AuditFormProps> = ({
  title = 'Get a Free 3-Point Rufus & Storefront Audit',
  subtitle = 'Submit your title below. Within 48 hours our strategy desk returns an actionable brief covering AI readability, storefront conversion leaks, and category positioning.',
  submitLabel = 'Get My Free Audit',
  compact = false,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bookRef, setBookRef] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!bookRef.trim()) {
      setError('Please provide your Amazon book link or book title.');
      return;
    }

    setIsSubmitting(true);

    window.setTimeout(() => {
      const record: SubmittedData = {
        name: name.trim(),
        email: email.trim(),
        bookRef: bookRef.trim(),
        submittedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      };

      try {
        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing]));
      } catch {
        // Ignore storage quota errors
      }

      setSubmitted(record);
      setIsSubmitting(false);
    }, 650);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-[#14120E] border border-[#D4AF37]/45 p-8 md:p-10 text-center studio-radial-top">
        <div className="w-14 h-14 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/50 text-[#D4AF37] flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold mb-3">
          Audit Request Confirmed
        </h3>
        <p className="text-gray-300 max-w-lg mx-auto mb-6 leading-relaxed">
          Thank you, <span className="text-white font-medium">{submitted.name}</span>. Your 3-Point Rufus &amp; Storefront Audit brief is queued for manual review and will be delivered within 48 business hours.
        </p>

        <div className="max-w-md mx-auto rounded-xl bg-[#0E0D0A] border border-white/10 p-4 text-left space-y-2 text-sm mb-6">
          <div className="flex justify-between gap-4">
            <span className="text-gray-400">Book / Link</span>
            <span className="text-white font-medium truncate">{submitted.bookRef}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-gray-400">Delivery Email</span>
            <span className="text-[#D4AF37] font-medium truncate">{submitted.email}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-gray-400">Received</span>
            <span className="text-gray-300 tabular-nums">{submitted.submittedAt}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setName('');
            setEmail('');
            setBookRef('');
          }}
          className="text-sm font-medium text-[#D4AF37] hover:text-white transition-colors cursor-pointer"
        >
          Submit another title
        </button>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl bg-[#14120E] border border-[#D4AF37]/25 shadow-2xl shadow-black/50 studio-radial-top ${
        compact ? 'p-6 md:p-8' : 'p-7 sm:p-10 md:p-12'
      }`}
    >
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2 className="font-serif text-3xl sm:text-4xl text-white font-semibold mb-3">
          {title}
        </h2>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          {subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="max-w-2xl mx-auto space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5 text-left">
            <label htmlFor="audit-name" className="block text-xs font-medium text-gray-300">
              Your Name
            </label>
            <input
              id="audit-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Mercer"
              className="w-full rounded-lg bg-[#0E0D0A] border border-white/12 focus:border-[#D4AF37] px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-colors focus:outline-none"
            />
          </div>
          <div className="space-y-1.5 text-left">
            <label htmlFor="audit-email" className="block text-xs font-medium text-gray-300">
              Your Email
            </label>
            <input
              id="audit-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="author@domain.com"
              className="w-full rounded-lg bg-[#0E0D0A] border border-white/12 focus:border-[#D4AF37] px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-colors focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5 text-left">
          <label htmlFor="audit-book" className="block text-xs font-medium text-gray-300">
            Your Amazon Book Link or Book Title
          </label>
          <input
            id="audit-book"
            type="text"
            value={bookRef}
            onChange={(e) => setBookRef(e.target.value)}
            placeholder="https://amazon.com/dp/... or Book Title"
            className="w-full rounded-lg bg-[#0E0D0A] border border-white/12 focus:border-[#D4AF37] px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-colors focus:outline-none"
          />
        </div>

        {error && (
          <p className="text-sm text-red-400 text-left" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-[#F5C542] text-[#0A0A0A] font-semibold text-sm sm:text-base hover:bg-[#EAB308] transition-all gold-glow-btn disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting Audit Request...
            </>
          ) : (
            submitLabel
          )}
        </button>

        <p className="flex items-center justify-center gap-2 text-xs text-gray-400 pt-2">
          <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
          100% Safe · No KDP password or account access required
        </p>
      </form>
    </div>
  );
};
