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
      {/* Main row: Locked height Left Fleet Card + 3 Uniform-Height Process Cards (zero jumping!) */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left Featured Fleet Card — locked exact match to cards right */}
        <div className="relative hidden lg:col-span-3 lg:flex">
          <div className="relative h-full min-h-[400px] w-full overflow-hidden rounded-2xl bg-[#012255] shadow-[0_20px_50px_rgba(1,34,85,0.14)]">
            <Image
              src="/images/footer-truck.jpg"
              alt="Movexa freight semi-truck parked beside red shipping containers at dusk"
              fill
              sizes="360px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#011B44]/95 via-[#011B44]/25 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2ECC87]/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#2ECC87] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2ECC87]" /> Live Fleet
              </span>
              <p className="mt-2.5 font-display text-2xl uppercase leading-none tracking-tight">
                24/7 GPS-SEALED
                <br />
                DISPATCH
              </p>
              <p className="mt-1.5 text-xs text-white/80">
                Real-time telemetry from origin bay to consignee dock.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Equal-Height Process Cards (no layout shift on selection) */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-3 lg:col-span-9">
          {PROCESS_STEPS.slice(0, 3).map((item, idx) => {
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
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Step 04 Rail & Customs Strip + Synced Controls */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[#012255]/8 sm:flex-row sm:items-center sm:px-6">
        <button
          type="button"
          onClick={() => setActiveIndex(3)}
          className={`flex flex-1 items-center gap-4 text-left transition cursor-pointer ${
            activeIndex === 3 ? 'opacity-100' : 'opacity-85 hover:opacity-100'
          }`}
        >
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-xl ${
              activeIndex === 3
                ? 'bg-[#FF9500] text-white'
                : 'bg-[#FF9500]/15 text-[#FF9500]'
            }`}
          >
            04/
          </span>
          <div>
            <p className="font-display text-xl uppercase leading-none tracking-wide text-[#012255]">
              {PROCESS_STEPS[3].title}
            </p>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">{PROCESS_STEPS[3].description}</p>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-3 self-end sm:self-auto">
          <span className="hidden rounded-full bg-[#2ECC87]/15 px-3.5 py-1.5 text-xs font-bold text-[#0F8A56] md:inline-flex">
            Active: {activeStep.step} {activeStep.title}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous handling step"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#012255]/20 bg-white text-[#012255] transition hover:border-[#012255] hover:bg-[#012255] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next handling step"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#012255] bg-[#012255] text-white transition hover:bg-[#0B45BF] hover:border-[#0B45BF] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
