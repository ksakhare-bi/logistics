'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Wrench,
  Crosshair,
  Globe2,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/services', label: 'Services', icon: Wrench },
  { href: '/tracking', label: 'Tracking', icon: Crosshair },
  { href: '/about', label: 'About Us', icon: Globe2 },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solidHeader = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'border-b border-white/10 bg-[#012255]/95 shadow-lg shadow-[#011330]/20 backdrop-blur-md'
          : 'border-b border-white/10 bg-[#011B44]/40 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1600px] items-center justify-between gap-4 px-6 sm:px-10 lg:px-14">
        {/* Brand Wordmark */}
        <div className="flex flex-1 items-center">
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-3xl uppercase tracking-tight text-white transition hover:opacity-90"
          >
            MOVEXA
            <span className="h-2 w-2 rounded-full bg-[#FFD22E]" aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop Nav Links — truly centered across viewport */}
        <nav aria-label="Primary navigation" className="hidden items-center justify-center gap-7 md:flex lg:gap-9">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap transition ${
                  isActive
                    ? 'text-[#FFD22E]'
                    : 'text-white/90 hover:text-[#FFD22E]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${isActive ? 'text-[#FFD22E]' : 'text-white/70'}`}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Primary CTA + Mobile Toggle */}
        <div className="flex flex-1 items-center justify-end gap-3">
          <Link
            href="/contact"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#FFD22E] px-5 py-2.5 text-sm font-bold text-[#012255] shadow-md transition hover:bg-[#ffc600] sm:inline-flex"
          >
            Get Quote <ChevronRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#012255] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-white/10 text-[#FFD22E]'
                      : 'text-white/90 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FFD22E] px-4 py-3 text-sm font-bold text-[#012255]"
            >
              Get Free Quote <ChevronRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
