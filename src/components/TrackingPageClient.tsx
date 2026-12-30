'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  CheckCircle2,
  CircleDot,
  Clock,
  Ship,
  MapPin,
  Package,
  FileCheck2,
  ArrowRight,
  Headphones,
  X,
} from 'lucide-react';
import { TRACKING_RECORDS, type TrackingRecord } from '@/data/logistics-data';

const SAMPLE_IDS = Object.keys(TRACKING_RECORDS);

export default function TrackingPageClient() {
  const searchParams = useSearchParams();
  const paramId = (searchParams.get('id') || 'MVX-904821').trim().toUpperCase();
  const matchedInitial = TRACKING_RECORDS[paramId];

  const [query, setQuery] = useState(paramId);
  const [activeRecord, setActiveRecord] = useState<TrackingRecord | null>(
    matchedInitial ?? TRACKING_RECORDS['MVX-904821']
  );
  const [error, setError] = useState(
    searchParams.get('id') && !matchedInitial
      ? `No exact match for "${paramId}". Showing sample shipment MVX-904821.`
      : ''
  );

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase();
    const match = TRACKING_RECORDS[cleaned];
    if (match) {
      setActiveRecord(match);
      setError('');
    } else {
      setActiveRecord(null);
      setError(`Waybill "${cleaned}" not found. Try one of the live demo IDs below.`);
    }
  }

  function pickSample(id: string) {
    setQuery(id);
    setActiveRecord(TRACKING_RECORDS[id]);
    setError('');
  }

  return (
    <section className="w-full bg-[#F0F7FC] py-16 lg:py-20">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        {/* Search Panel */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_18px_45px_rgba(1,34,85,0.06)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2ECC87]/15 px-3 py-1 text-xs font-bold text-[#0F8A56]">
                <span className="h-2 w-2 rounded-full bg-[#2ECC87]" /> Live Telemetry Feed
              </span>
              <h2 className="mt-2 font-sans text-2xl font-extrabold text-[#012255]">
                Look Up Waybill or Container Number
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-500">Try demo IDs:</span>
              {SAMPLE_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => pickSample(id)}
                  className={`rounded-full px-3.5 py-1.5 font-semibold transition cursor-pointer ${
                    activeRecord?.id === id
                      ? 'bg-[#012255] text-white'
                      : 'bg-[#EEF6FC] text-[#012255] hover:bg-[#DDF0FC]'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSearch} className="mt-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter waybill or container ID (e.g. MVX-904821)"
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-3.5 pl-12 pr-10 text-sm font-semibold text-[#012255] outline-none transition focus:border-[#7B61FF] focus:bg-white focus:ring-4 focus:ring-[#7B61FF]/15"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setError('');
                  }}
                  aria-label="Clear tracking search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-slate-200/70 hover:text-[#012255] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFD22E] px-8 py-3.5 text-sm font-bold text-[#012255] shadow-md transition hover:bg-[#ffc600] cursor-pointer"
            >
              Track Shipment <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {error && (
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
              {error}
            </p>
          )}
        </div>

        {/* Active Shipment Dashboard */}
        {activeRecord && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Summary Panel */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl bg-[#012255] p-6 text-white shadow-xl sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#A7C1D5]">{activeRecord.container}</p>
                    <p className="mt-1 font-display text-4xl tracking-tight">{activeRecord.id}</p>
                  </div>
                  <span className="rounded-full bg-[#2ECC87] px-4 py-1.5 text-xs font-bold text-[#012255]">
                    {activeRecord.status}
                  </span>
                </div>

                <div className="mt-6 space-y-4 border-t border-white/15 pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FFD22E]" />
                    <div>
                      <p className="text-xs text-[#A7C1D5]">Trade Corridor</p>
                      <p className="font-bold">
                        {activeRecord.origin} → {activeRecord.destination}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Ship className="mt-0.5 h-5 w-5 shrink-0 text-[#FF9500]" />
                    <div>
                      <p className="text-xs text-[#A7C1D5]">Vessel / Flight / Train</p>
                      <p className="font-bold">{activeRecord.vesselOrFlight}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#2ECC87]" />
                    <div>
                      <p className="text-xs text-[#A7C1D5]">Estimated Arrival</p>
                      <p className="font-bold">{activeRecord.eta}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#A7C1D5]">
                    <span>Transit Completion</span>
                    <span className="text-[#FFD22E]">{activeRecord.progress}%</span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#FF9500] via-[#FFD22E] to-[#2ECC87] transition-all duration-500"
                      style={{ width: `${activeRecord.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <Package className="h-5 w-5 text-[#012255]" />
                  <p className="mt-2 text-xs text-slate-500">Gross Weight</p>
                  <p className="mt-0.5 text-sm font-extrabold text-[#012255]">
                    {activeRecord.weight}
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <FileCheck2 className="h-5 w-5 text-[#7B61FF]" />
                  <p className="mt-2 text-xs text-slate-500">Incoterm</p>
                  <p className="mt-0.5 text-sm font-extrabold text-[#012255]">
                    {activeRecord.incoterm}
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <Ship className="h-5 w-5 text-[#FF9500]" />
                  <p className="mt-2 text-xs text-slate-500">Mode</p>
                  <p className="mt-0.5 text-sm font-extrabold text-[#012255]">
                    {activeRecord.mode}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#012255]/10 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF6FC] text-[#012255]">
                    <Headphones className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-[#012255]">Need help with this shipment?</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      24/7 customs, rerouting &amp; delay escalation desk
                    </p>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#012255] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0B45BF]"
                >
                  Contact Ops <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Milestone Timeline */}
            <div className="rounded-2xl bg-white p-6 shadow-[0_18px_45px_rgba(1,34,85,0.06)] sm:p-8 lg:col-span-7">
              <h3 className="font-sans text-xl font-bold text-[#012255]">
                Verified Route Milestones
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Sample demo telemetry synchronized with simulated AIS, customs EDI, and IoT seal
                events.
              </p>

              <ol className="mt-7 space-y-6">
                {activeRecord.milestones.map((m, i) => (
                  <li key={i} className="relative flex gap-4">
                    <div className="flex flex-col items-center">
                      {m.status === 'completed' ? (
                        <CheckCircle2 className="h-6 w-6 shrink-0 text-[#2ECC87]" />
                      ) : m.status === 'current' ? (
                        <CircleDot className="h-6 w-6 shrink-0 text-[#FF9500]" />
                      ) : (
                        <Clock className="h-6 w-6 shrink-0 text-slate-300" />
                      )}
                      {i < activeRecord.milestones.length - 1 && (
                        <span className="mt-2 h-full w-0.5 bg-slate-200" />
                      )}
                    </div>
                    <div className="pb-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <p className="text-base font-bold text-[#012255]">{m.stage}</p>
                        <span className="rounded-full bg-[#F0F7FC] px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {m.timestamp}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-bold text-[#7B61FF]">{m.location}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{m.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
