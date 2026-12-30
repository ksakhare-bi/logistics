'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Send, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

const SERVICE_OPTIONS = [
  { value: 'shipping', label: 'Ocean Freight (FCL / LCL)' },
  { value: 'air', label: 'Air Cargo & Charter' },
  { value: 'train', label: 'Intercontinental Rail' },
  { value: 'road', label: 'Cross-Border Road (FTL / LTL)' },
  { value: 'customs', label: 'Customs Brokerage & Warehousing' },
] as const;

type ServiceValue = (typeof SERVICE_OPTIONS)[number]['value'];

function resolveInitialMode(param: string | null): ServiceValue {
  if (!param) return 'shipping';
  const normalized = param.trim().toLowerCase();
  if (normalized === 'ocean') return 'shipping';
  if (SERVICE_OPTIONS.some((opt) => opt.value === normalized)) {
    return normalized as ServiceValue;
  }
  return 'shipping';
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const searchParams = useSearchParams();
  const initialMode = resolveInitialMode(searchParams.get('mode'));

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [mode, setMode] = useState<ServiceValue>(initialMode);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [details, setDetails] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState('');

  const selectedModeLabel =
    SERVICE_OPTIONS.find((opt) => opt.value === mode)?.label ?? 'Ocean Freight (FCL / LCL)';

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (!origin.trim() || !destination.trim()) {
      setError('Please specify both origin and destination ports or cities.');
      return;
    }
    if (!details.trim()) {
      setError('Please share brief cargo details (type, weight, or container size).');
      return;
    }
    setError('');
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`MVX-Q-${randomSuffix}`);
  }

  function handleReset() {
    setName('');
    setCompany('');
    setEmail('');
    setOrigin('');
    setDestination('');
    setDetails('');
    setError('');
    setSubmittedRef(null);
  }

  if (submittedRef) {
    return (
      <div className="rounded-3xl bg-white p-7 text-center shadow-2xl sm:p-9">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2ECC87]/15 text-[#2ECC87]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="mt-4 inline-flex items-center rounded-full bg-[#EEF6FC] px-3.5 py-1 text-xs font-extrabold tracking-wider text-[#012255]">
          REF: {submittedRef}
        </p>
        <h3 className="mt-3 font-sans text-2xl font-bold text-[#012255]">Quote Request Received</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you, <span className="font-semibold text-[#012255]">{name}</span>
          {company.trim() ? ` (${company.trim()})` : ''}. A Movexa trade lane specialist will send{' '}
          <span className="font-semibold text-[#012255]">{selectedModeLabel}</span> options for{' '}
          <span className="font-semibold text-[#012255]">
            {origin.trim()} → {destination.trim()}
          </span>{' '}
          to <span className="font-semibold text-[#012255]">{email.trim()}</span> within 2 business
          hours.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full bg-[#012255] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B45BF] cursor-pointer"
          >
            Request Another Quote
          </button>
          <Link
            href="/tracking"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#012255]/20 px-5 py-2.5 text-sm font-semibold text-[#012255] transition hover:bg-[#EEF6FC]"
          >
            Track Demo Shipment <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
      noValidate
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-sans text-2xl font-bold tracking-tight text-[#0B1426]">
            Request a Freight Quote
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Spot allocations, customs audits, or contract trade lane rates.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2ECC87]/15 px-3 py-1 text-[11px] font-bold text-[#0F8A56]">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" /> 2-Hr SLA
        </span>
      </div>

      <div className="mt-5 space-y-3.5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1 block text-xs font-semibold text-[#012255]">
              Full Name *
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Cooper"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1426] placeholder:text-slate-400 outline-none transition focus:border-[#7B61FF] focus:bg-white focus:ring-4 focus:ring-[#7B61FF]/15"
            />
          </div>
          <div>
            <label
              htmlFor="contact-company"
              className="mb-1 block text-xs font-semibold text-[#012255]"
            >
              Company
            </label>
            <input
              id="contact-company"
              type="text"
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme Manufacturing"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1426] placeholder:text-slate-400 outline-none transition focus:border-[#7B61FF] focus:bg-white focus:ring-4 focus:ring-[#7B61FF]/15"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-email" className="mb-1 block text-xs font-semibold text-[#012255]">
              Work Email *
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@company.com"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1426] placeholder:text-slate-400 outline-none transition focus:border-[#7B61FF] focus:bg-white focus:ring-4 focus:ring-[#7B61FF]/15"
            />
          </div>
          <div>
            <label htmlFor="contact-mode" className="mb-1 block text-xs font-semibold text-[#012255]">
              Service Mode *
            </label>
            <select
              id="contact-mode"
              value={mode}
              onChange={(e) => setMode(e.target.value as ServiceValue)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1426] outline-none transition focus:border-[#7B61FF] focus:bg-white focus:ring-4 focus:ring-[#7B61FF]/15"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-origin"
              className="mb-1 block text-xs font-semibold text-[#012255]"
            >
              Origin Port / City *
            </label>
            <input
              id="contact-origin"
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder="Shanghai (CNSHA)"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1426] placeholder:text-slate-400 outline-none transition focus:border-[#7B61FF] focus:bg-white focus:ring-4 focus:ring-[#7B61FF]/15"
            />
          </div>
          <div>
            <label
              htmlFor="contact-destination"
              className="mb-1 block text-xs font-semibold text-[#012255]"
            >
              Destination Port / City *
            </label>
            <input
              id="contact-destination"
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Rotterdam (NLRTM)"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1426] placeholder:text-slate-400 outline-none transition focus:border-[#7B61FF] focus:bg-white focus:ring-4 focus:ring-[#7B61FF]/15"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1 block text-xs font-semibold text-[#012255]"
          >
            Cargo Details &amp; Incoterms *
          </label>
          <textarea
            id="contact-message"
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Commodity, gross weight, container size (e.g. 2×40ft HC), target Incoterm (FOB/CIF/DDP)..."
            className="w-full resize-none rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1426] placeholder:text-slate-400 outline-none transition focus:border-[#7B61FF] focus:bg-white focus:ring-4 focus:ring-[#7B61FF]/15"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs font-semibold text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF9500] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FF9500]/25 transition hover:bg-[#e58600] cursor-pointer"
        >
          Request Lane Quote <Send className="h-4 w-4" aria-hidden="true" />
        </button>

        <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-[#2ECC87]" aria-hidden="true" />
          Demo inquiry form · No spam · Direct trade-lane desk response
        </p>
      </div>
    </form>
  );
}
