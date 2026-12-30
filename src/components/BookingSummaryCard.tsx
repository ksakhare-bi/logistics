'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BOOKING_PERIODS } from '@/data/logistics-data';

type PeriodKey = keyof typeof BOOKING_PERIODS;
const PERIOD_OPTIONS: PeriodKey[] = ['Today', 'This Week', 'This Month'];

export default function BookingSummaryCard() {
  const [period, setPeriod] = useState<PeriodKey>('Today');
  const [menuOpen, setMenuOpen] = useState(false);

  const data = BOOKING_PERIODS[period];

  return (
    <div className="relative rounded-2xl bg-[#C2EBFC] p-6 shadow-[0_14px_40px_rgba(1,34,85,0.06)]">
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

      {/* Clean Flat Rows separated by Dashed Dividers (exact Movexa style) */}
      <div className="mt-5 divide-y divide-dashed divide-[#012255]/15">
        {data.items.map((item) => (
          <div key={item.id} className="flex items-start justify-between gap-3 py-3.5 first:pt-0">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#012255]">{item.title}</p>
              <p className="mt-0.5 truncate text-xs font-medium text-[#012255]/65">
                {item.client.split('·')[0].trim()}
              </p>
            </div>
            <p className="shrink-0 text-sm font-extrabold text-[#012255]">{item.amount}</p>
          </div>
        ))}
      </div>

      {/* Total Row */}
      <div className="flex items-center justify-between border-t border-dashed border-[#012255]/20 pt-4">
        <p className="text-sm font-bold text-[#012255]">Total Shipment:</p>
        <p className="font-sans text-lg font-extrabold tracking-tight text-[#012255]">
          {data.total}
        </p>
      </div>
    </div>
  );
}
