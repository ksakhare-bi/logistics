'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROCESS_STEPS } from '@/data/logistics-data';

export default function ProcessCarousel() {
  const [activeIndex, setActiveIndex] = useState(1);

  function prev() {
    setActiveIndex((i) => (i - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  }

  function next() {
    setActiveIndex((i) => (i + 1) % PROCESS_STEPS.length);
  }

  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <div className="relative mt-12">
      {/* Uniform 4-Column Step Grid — all 01–04 cards live together with equal height */}
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PROCESS_STEPS.map((item, idx) => {
          const isHighlighted = activeIndex === idx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group flex h-full min-h-[380px] flex-col justify-between rounded-2xl bg-white p-5 text-left transition-all duration-300 cursor-pointer ${
                isHighlighted
                  ? 'shadow-[0_24px_55px_rgba(1,34,85,0.14)] ring-2 ring-[#012255]'
                  : 'shadow-[0_10px_28px_rgba(1,34,85,0.06)] ring-1 ring-[#012255]/8 hover:shadow-[0_18px_40px_rgba(1,34,85,0.10)]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-2xl uppercase leading-none tracking-tight text-[#012255]">
                    <span className="text-[#0B45BF]">{item.step}</span> {item.title}
                  </h3>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                      isHighlighted
                        ? 'bg-[#FFD22E] text-[#012255]'
                        : 'bg-[#EEF6FC] text-[#012255] group-hover:bg-[#012255] group-hover:text-white'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Live Fleet Status Strip + Synced Step Controls */}
      <div className="mt-6 flex flex-col justify-between gap-5 rounded-2xl bg-[#012255] p-4 text-white shadow-[0_18px_45px_rgba(1,34,85,0.14)] sm:p-5 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4">
          <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15 sm:block">
            <Image
              src="/images/footer-truck.jpg"
              alt="Movexa freight semi-truck parked beside red shipping containers at dusk"
              fill
              sizes="96px"
              className="object-cover"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2ECC87]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2ECC87]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2ECC87]" /> Live Fleet
            </span>
            <p className="mt-1.5 font-display text-xl uppercase leading-none tracking-wide text-white sm:text-2xl">
              24/7 GPS-SEALED DISPATCH
            </p>
            <p className="mt-1 text-xs text-white/75 sm:text-sm">
              Real-time telemetry from origin bay to consignee dock.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 lg:justify-end lg:border-t-0 lg:pt-0">
          <span className="inline-flex rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-[#FFD22E]">
            Active: {activeStep.step} {activeStep.title}
          </span>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Handling steps">
              {PROCESS_STEPS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  aria-label={`Select ${item.step} ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeIndex === idx
                      ? 'w-6 bg-[#FFD22E]'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous handling step"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:border-white hover:bg-white hover:text-[#012255] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next handling step"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFD22E] text-[#012255] transition hover:bg-[#ffc600] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
