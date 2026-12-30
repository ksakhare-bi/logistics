'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '@/data/logistics-data';

export default function TestimonialsCarousel() {
  const [startIdx, setStartIdx] = useState(0);

  function prev() {
    setStartIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }

  function next() {
    setStartIdx((i) => (i + 1) % TESTIMONIALS.length);
  }

  // Show 3 cards in sliding rotational order on desktop
  const visible = [0, 1, 2].map((offset) => TESTIMONIALS[(startIdx + offset) % TESTIMONIALS.length]);

  return (
    <div>
      {/* Header Row matching Movexa Shot 1 */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-tight text-[#012255] sm:text-5xl">
          OUR CLIENT TESTIMONIALS
        </h2>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#012255]/20 bg-white text-[#012255]/70 transition hover:border-[#012255] hover:text-[#012255] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#012255] bg-white text-[#012255] transition hover:bg-[#012255] hover:text-white cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Cards Row */}
      <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
        {visible.map((t) => (
          <article
            key={t.id}
            className="flex min-h-[250px] flex-col justify-between rounded-2xl bg-white p-6 shadow-[0_12px_36px_rgba(1,34,85,0.06)] transition hover:shadow-[0_20px_50px_rgba(1,34,85,0.10)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-[#F0F7FC] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Client
                </span>
                <div className="inline-flex items-center gap-1 text-sm font-extrabold text-[#012255]">
                  <span>{t.rating}</span>
                  <Star className="h-4 w-4 fill-[#F5A623] text-[#F5A623]" />
                </div>
              </div>

              <p className="mt-5 text-[15px] font-bold leading-relaxed text-[#012255]">
                “{t.quote}”
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-[#EEF6FC]">
                  <Image
                    src={t.avatar}
                    alt={`${t.name}, ${t.role} at ${t.company}`}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#012255]">{t.name}</p>
                  <p className="truncate text-xs text-slate-500">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
              <p className="hidden max-w-[110px] text-right text-[11px] font-medium leading-tight text-slate-400 xl:block">
                {t.tagline}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
