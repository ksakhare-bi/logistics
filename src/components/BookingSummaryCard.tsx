'use client';

import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { BOOKING_PERIODS } from '@/data/logistics-data';

type PeriodKey = keyof typeof BOOKING_PERIODS;
const PERIOD_OPTIONS: PeriodKey[] = ['Today', 'This Week', 'This Month'];

export default function BookingSummaryCard() {
  const [period, setPeriod] = useState<PeriodKey>('Today');
  const [menuOpen, setMenuOpen] = useState(false);

  const data = BOOKING_PERIODS[period];

  return (
    <div className="relative flex h-full flex-col justify-between rounded-2xl bg-[#DDF0FC] p-6 shadow-[0_18px_45px_rgba(1,34,85,0.08)]">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-xl uppercase tracking-tight text-[#012255]">
          TOTAL BOOKING
        </h3>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={menuOpen}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#012255] shadow-sm transition hover:bg-slate-50 cursor-pointer"
          >
            {period}
            <ChevronDown className={`h-3.5 w-3.5 transition ${menuOpen ? 'rotate-180' : ''}`} />
          </button>

          {menuOpen && (
            <ul
              role="listbox"
              aria-label="Booking period"
              className="absolute right-0 z-20 mt-1.5 w-32 overflow-hidden rounded-xl border border-slate-100 bg-white py-1 shadow-xl"
            >
              {PERIOD_OPTIONS.map((opt) => (
                <li key={opt}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={opt === period}
                    onClick={() => {
                      setPeriod(opt);
                      setMenuOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 text-left text-xs font-semibold transition cursor-pointer ${
                      opt === period
                        ? 'bg-[#EEF6FC] text-[#012255]'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-[#012255]'
                    }`}
                  >
                    {opt}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Booking Rows */}
      <div className="mt-4 space-y-3">
        {data.items.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-3 rounded-xl bg-white/75 px-3.5 py-3 backdrop-blur-sm"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#012255]">{item.title}</p>
              <p className="mt-0.5 truncate text-[11px] font-medium text-slate-500">
                {item.client}
              </p>
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#012255]/8 px-2 py-0.5 text-[10px] font-semibold text-[#012255]">
                {item.mode} <ArrowRight className="h-2.5 w-2.5" /> {item.route}
              </span>
            </div>
            <p className="shrink-0 text-sm font-extrabold text-[#012255]">{item.amount}</p>
          </div>
        ))}
      </div>

      {/* Divider + Total */}
      <div className="mt-4 flex items-center justify-between border-t border-[#012255]/15 pt-4">
        <div>
          <p className="text-xs font-semibold text-[#012255]/75">Total Shipment:</p>
          <p className="text-[11px] font-medium text-[#0B45BF]">{data.shipmentsCount}</p>
        </div>
        <p className="font-sans text-xl font-extrabold tracking-tight text-[#012255]">
          {data.total}
        </p>
      </div>
    </div>
  );
}
