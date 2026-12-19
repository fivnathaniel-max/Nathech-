import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { DIVISIONS, STUDIO_IMAGES } from '../data/studioData';
import { AskLenaWidget } from './AskLenaWidget';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const isServiceActive = pathname.startsWith('/services/');

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 relative py-1 ${
      active
        ? 'text-[#D4AF37]'
        : 'text-gray-300 hover:text-white'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-white">
      {/* Persistent Sticky Header */}
      <header className="sticky top-0 z-40 h-[72px] bg-[#0A0A0A]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Left Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <span className="w-9 h-9 rounded-lg overflow-hidden bg-[#0A0A0A] border border-[#D4AF37]/25 group-hover:border-[#F5C542]/60 shadow-[0_0_16px_rgba(212,175,55,0.18)] transition-all shrink-0 flex items-center justify-center">
              <img
                src={STUDIO_IMAGES.logo}
                alt="NathechStudio N logo"
                className="w-full h-full object-cover scale-[1.35]"
              />
            </span>
            <span className="font-serif text-base sm:text-lg font-bold tracking-[0.14em] text-white group-hover:text-[#D4AF37] transition-colors">
              NATHECHSTUDIO
            </span>
          </Link>

          {/* Center Navigation (Desktop) */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Primary navigation"
          >
            <Link to="/" className={navLinkClass(pathname === '/')}>
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                aria-expanded={dropdownOpen}
                className={`${navLinkClass(isServiceActive)} inline-flex items-center gap-1 cursor-pointer`}
              >
                Services &amp; Divisions
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-[#D4AF37]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px]"
                  >
                    <div className="rounded-xl bg-[#12100C] border border-white/12 shadow-2xl shadow-black/80 p-2">
                      {DIVISIONS.map((div) => (
                        <Link
                          key={div.id}
                          to={div.route}
                          onClick={() => setDropdownOpen(false)}
                          className={`block rounded-lg px-3.5 py-2.5 transition-colors ${
                            pathname === div.route
                              ? 'bg-[#D4AF37]/12 text-[#D4AF37]'
                              : 'hover:bg-white/5 text-white'
                          }`}
                        >
                          <p className="text-sm font-medium leading-snug">
                            {div.fullTitle}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            {div.tagline}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/rufus-cosmo-lab"
              className={navLinkClass(pathname === '/rufus-cosmo-lab')}
            >
              Rufus &amp; COSMO Lab
            </Link>
            <Link
              to="/portfolio"
              className={navLinkClass(pathname === '/portfolio')}
            >
              Portfolio
            </Link>
            <Link
              to="/film-pr"
              className={navLinkClass(pathname === '/film-pr')}
            >
              Film &amp; PR
            </Link>
            <Link to="/about" className={navLinkClass(pathname === '/about')}>
              About
            </Link>
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/audit"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#F5C542] text-[#0A0A0A] text-xs font-bold tracking-wide hover:bg-[#EAB308] transition-all gold-glow-btn whitespace-nowrap shrink-0"
            >
              Free Storefront Audit
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 bg-[#0A0A0A]/98 backdrop-blur-xl border-t border-white/10 overflow-y-auto z-50"
            >
              <nav className="px-6 py-6 flex flex-col gap-2">
                <Link
                  to="/"
                  className="py-3 border-b border-white/10 text-base font-medium text-white hover:text-[#D4AF37]"
                >
                  Home
                </Link>

                <div className="border-b border-white/10 py-2">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((o) => !o)}
                    className="w-full py-2 flex items-center justify-between text-base font-medium text-white cursor-pointer"
                  >
                    Services &amp; Divisions
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileServicesOpen ? 'rotate-180 text-[#D4AF37]' : ''
                      }`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="pl-3 pb-2 space-y-2 mt-1">
                      {DIVISIONS.map((div) => (
                        <Link
                          key={div.id}
                          to={div.route}
                          className="block py-1.5 text-sm text-gray-300 hover:text-[#D4AF37]"
                        >
                          {div.fullTitle}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/rufus-cosmo-lab"
                  className="py-3 border-b border-white/10 text-base font-medium text-white hover:text-[#D4AF37]"
                >
                  The 2026 Rufus &amp; COSMO Lab
                </Link>
                <Link
                  to="/portfolio"
                  className="py-3 border-b border-white/10 text-base font-medium text-white hover:text-[#D4AF37]"
                >
                  Portfolio &amp; 3D Showroom
                </Link>
                <Link
                  to="/film-pr"
                  className="py-3 border-b border-white/10 text-base font-medium text-white hover:text-[#D4AF37]"
                >
                  Film &amp; PR
                </Link>
                <Link
                  to="/about"
                  className="py-3 border-b border-white/10 text-base font-medium text-white hover:text-[#D4AF37]"
                >
                  About
                </Link>

                <Link
                  to="/audit"
                  className="mt-6 w-full py-3.5 rounded-lg bg-[#F5C542] hover:bg-[#EAB308] text-[#0A0A0A] text-center font-bold text-sm transition-colors"
                >
                  Free Storefront Audit
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Global Footer */}
      <footer className="bg-[#080807] relative">
        <div
          className="h-px w-full"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.45) 50%, transparent 100%)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-5 space-y-4">
              <Link to="/" className="inline-flex items-center gap-3 group">
                <span className="w-12 h-12 rounded-xl overflow-hidden bg-[#0A0A0A] border border-[#D4AF37]/30 group-hover:border-[#F5C542]/60 shadow-[0_0_24px_rgba(212,175,55,0.22)] transition-all shrink-0 flex items-center justify-center">
                  <img
                    src={STUDIO_IMAGES.logo}
                    alt="NathechStudio N logo"
                    className="w-full h-full object-cover scale-[1.35]"
                  />
                </span>
                <span className="font-serif text-xl font-bold tracking-[0.12em] text-white group-hover:text-[#D4AF37] transition-colors">
                  NATHECHSTUDIO
                </span>
              </Link>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37]">
                MARKET · PRODUCE · PUBLISH · INSPIRE
              </p>
              <div className="space-y-1.5 text-sm text-gray-400 pt-2">
                <p>
                  <a
                    href="https://nathechstudio.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    https://nathechstudio.com
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:contact@nathechstudio.com"
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    contact@nathechstudio.com
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:info@nathechstudio.com"
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    info@nathechstudio.com
                  </a>
                </p>
              </div>
            </div>

            {/* Divisions */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-white">
                Divisions
              </p>
              <ul className="space-y-2.5 text-sm text-gray-400">
                {DIVISIONS.map((div) => (
                  <li key={div.id}>
                    <Link
                      to={div.route}
                      className="hover:text-[#D4AF37] transition-colors"
                    >
                      {div.fullTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Studio */}
            <div className="lg:col-span-2 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-white">
                Studio
              </p>
              <ul className="space-y-2.5 text-sm text-gray-400">
                <li>
                  <Link
                    to="/rufus-cosmo-lab"
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    Rufus &amp; COSMO Lab
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portfolio"
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    Portfolio &amp; 3D Showroom
                  </Link>
                </li>
                <li>
                  <Link
                    to="/film-pr"
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    Film &amp; PR Hub
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="lg:col-span-2 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-white">
                Company
              </p>
              <ul className="space-y-2.5 text-sm text-gray-400">
                <li>
                  <Link to="/about" className="hover:text-[#D4AF37] transition-colors">
                    About NathechStudio
                  </Link>
                </li>
                <li>
                  <Link to="/audit" className="hover:text-[#D4AF37] transition-colors">
                    Free Storefront Audit
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:contact@nathechstudio.com"
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    Studio Inquiries
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>© 2026 NathechStudio. All rights reserved.</p>
            <p>100% Safe · No-KDP-Password Guarantee</p>
          </div>
        </div>
      </footer>

      {/* Floating Chat Assistant */}
      <AskLenaWidget />
    </div>
  );
};
