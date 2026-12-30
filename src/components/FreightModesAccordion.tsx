'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Clock, ShieldCheck, Route } from 'lucide-react';
import { FREIGHT_MODES, type FreightModeId } from '@/data/logistics-data';

export default function FreightModesAccordion() {
  const [activeId, setActiveId] = useState<FreightModeId>('shipping');

  return (
    <div className="mt-10 space-y-3.5">
      {FREIGHT_MODES.map((mode) => {
        const isActive = mode.id === activeId;
        return (
          <div
            key={mode.id}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onClick={() => setActiveId(mode.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveId(mode.id);
              }
            }}
            className={`group overflow-hidden rounded-2xl transition-all duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#012255] ${
              isActive
                ? 'bg-[#FF9500] text-[#0B1426] shadow-xl shadow-[#FF9500]/20'
                : 'bg-[#F5F7FA] text-[#012255] hover:bg-[#EAF1F8]'
            }`}
          >
            <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-6 md:grid-cols-12">
              {/* Left Text Column — strict aligned 2-subcolumn grid (number | title+desc) */}
              <div className="flex items-start gap-4 md:col-span-7 lg:col-span-8">
                <span
                  className={`w-10 shrink-0 pt-0.5 font-sans text-lg font-extrabold tabular-nums sm:text-xl ${
                    isActive ? 'text-[#012255]' : 'text-[#012255]/45'
                  }`}
                >
                  {mode.number}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`font-sans text-xl font-bold tracking-tight sm:text-2xl ${
                        isActive ? 'text-[#0B1426]' : 'text-[#012255]'
                      }`}
                    >
                      {mode.title}
                    </h3>
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                        isActive
                          ? 'bg-[#012255] text-white'
                          : 'bg-white text-[#012255] shadow-sm group-hover:bg-[#012255] group-hover:text-white'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {isActive ? (
                    <div className="mt-3 space-y-4">
                      <p className="max-w-2xl text-sm leading-relaxed text-[#0B1426]/90 sm:text-[15px]">
                        {mode.description}
                      </p>
                      <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-[#012255]">
                          <Clock className="h-3.5 w-3.5 text-[#FF9500]" />
                          {mode.transitTime}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-[#012255]">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#2ECC87]" />
                          Incoterms: {mode.incoterms}
                        </span>
                        <span className="inline-flex items-center rounded-full bg-[#012255] px-3.5 py-1.5 text-white">
                          {mode.capacity}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#012255]/15 pt-3.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#012255]/85">
                          <Route className="h-3.5 w-3.5 shrink-0 text-[#012255]" aria-hidden="true" />
                          <span className="text-[#012255]/65">Key Corridors:</span>
                          {mode.corridors.map((corridor) => (
                            <span
                              key={corridor}
                              className="rounded-md bg-[#012255]/10 px-2 py-0.5 text-[11px] font-bold text-[#012255]"
                            >
                              {corridor}
                            </span>
                          ))}
                        </div>

                        <Link
                          href={`/contact?mode=${mode.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#012255] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#0B45BF]"
                        >
                          Request {mode.title} Quote
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-1.5 max-w-xl text-sm text-slate-600">{mode.shortDesc}</p>
                  )}
                </div>
              </div>

              {/* Right Thumbnail — razor-sharp consistent width & ratio */}
              <div className="md:col-span-5 lg:col-span-4">
                <div
                  className={`relative w-full overflow-hidden rounded-xl transition-all duration-300 ${
                    isActive ? 'h-48 shadow-lg sm:h-56' : 'h-24 sm:h-28'
                  }`}
                >
                  <Image
                    src={mode.image}
                    alt={mode.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 440px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
