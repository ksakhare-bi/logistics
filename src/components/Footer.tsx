'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronRight,
  Phone,
  Send,
  CheckCircle2,
  Globe2,
} from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'HOME', href: '/' },
  { label: 'SERVICES', href: '/services' },
  { label: 'TRACKING', href: '/tracking' },
  { label: 'ABOUT US', href: '/about' },
  { label: 'CONTACT US', href: '/contact' },
];

export default function Footer() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setName('');
    setEmail('');
  }

  return (
    <footer className="w-full overflow-hidden bg-[#012255] text-white">
      {/* MOVEXA Full-Bleed 2-Column Split Footer */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
        {/* Left Column (~60%) */}
        <div className="flex flex-col justify-between gap-12 px-5 py-14 sm:px-8 lg:col-span-7 lg:border-r lg:border-white/10 lg:px-12 lg:py-16">
          <div>
            <h2 className="font-display text-3xl uppercase leading-[0.98] tracking-tight text-white sm:text-4xl lg:text-5xl">
              SIGNUP TO RECEIVE OUR OFFER,
              <br />
              AND STAY UP TO DATE
            </h2>

            {subscribed ? (
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-[#2ECC87]/40 bg-[#2ECC87]/15 px-5 py-3.5 text-sm font-semibold text-[#A7F3D0]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2ECC87]" />
                Subscribed! Monthly freight rate bulletins are on their way.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  aria-label="Your Name"
                  required
                  className="flex-1 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-[#9EBAD6] outline-none transition focus:border-[#FFD22E]"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  required
                  className="flex-1 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-[#9EBAD6] outline-none transition focus:border-[#FFD22E]"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#FFD22E] px-6 py-3 text-sm font-bold text-[#012255] transition hover:bg-[#ffc600] cursor-pointer"
                >
                  Submit <ChevronRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          {/* Bottom Row: Thumbnail + Giant Wordmark | Contact Details */}
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <div className="relative h-24 w-44 overflow-hidden rounded-xl border border-white/10 shadow-lg">
                <Image
                  src="/images/footer-truck.jpg"
                  alt="Movexa freight truck at red container terminal"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 font-display text-6xl leading-[0.85] tracking-tight text-white sm:text-7xl">
                MOVEXA
              </p>
            </div>

            <div className="space-y-2.5 text-sm sm:text-right">
              <p className="font-display text-lg uppercase tracking-wide text-[#FFD22E]">
                CONTACT WITH US —
              </p>
              <a
                href="tel:+18004827390"
                className="flex items-center gap-2 text-[#D5E4F5] transition hover:text-white sm:justify-end"
              >
                <Phone className="h-4 w-4 text-[#FFD22E]" />
                +1 (800) 482-7390
              </a>
              <a
                href="mailto:ops@movexaglobal.com"
                className="flex items-center gap-2 text-[#D5E4F5] transition hover:text-white sm:justify-end"
              >
                <Send className="h-4 w-4 text-[#2ECC87]" />
                ops@movexaglobal.com
              </a>
              <p className="flex items-center gap-2 text-xs text-[#9EBAD6] sm:justify-end">
                <Globe2 className="h-3.5 w-3.5" /> Rotterdam · New York · Singapore · Dubai
              </p>
            </div>
          </div>
        </div>

        {/* Right Column (~40%) — Giant Stacked Page Links evenly filling height */}
        <div className="flex h-full flex-col justify-between border-t border-white/10 lg:col-span-5 lg:border-t-0">
          {FOOTER_LINKS.map((link, idx) => (
            <Link
              key={link.href}
              href={link.href}
              className={`group flex flex-1 items-center justify-between px-6 py-5 font-display text-4xl uppercase tracking-tight text-[#9EBAD6] transition hover:bg-white/5 hover:text-white sm:px-10 sm:text-5xl lg:px-14 ${
                idx < FOOTER_LINKS.length - 1 ? 'border-b border-white/10' : ''
              }`}
            >
              <span>{link.label}</span>
              <ChevronRight className="h-7 w-7 text-[#FFD22E] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>

      {/* FILLLO Full-Bleed Vibrant Violet Bottom Accent Strip */}
      <div className="w-full bg-gradient-to-r from-[#7B61FF] via-[#6F55EE] to-[#5B44D6] text-white">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            <span>Safe &amp; Reliable</span>
            <span className="h-px w-8 bg-white/70" aria-hidden="true" />
            <span className="text-white/90">Global Logistics Support</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-white/90">
            <Link href="/about" className="inline-flex items-center gap-1.5 transition hover:text-white">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              Instagram
            </Link>
            <Link href="/about" className="inline-flex items-center gap-1.5 transition hover:text-white">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-1.5 transition hover:text-white">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Twitter
            </Link>
            <span className="text-white/75">© 2026 Movexa Global Freight Ltd.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
