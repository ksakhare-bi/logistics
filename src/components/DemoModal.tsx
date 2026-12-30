'use client';

import { useEffect } from 'react';
import { X, Radio, Thermometer, ShieldCheck, Globe2, ArrowRight } from 'lucide-react';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
  onOpenTracking: () => void;
}

export default function DemoModal({ open, onClose, onOpenTracking }: DemoModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#011330]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Movexa Clear Vision IoT telemetry demo"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#012255] p-6 text-white shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#FFD22E]">
              <Radio className="h-3.5 w-3.5" /> Clear Vision IoT Platform
            </span>
            <h3 className="mt-2 font-display text-3xl uppercase tracking-tight sm:text-4xl">
              Live Cargo Telemetry Preview
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo preview"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm text-[#C8DAEE]">
          Every Movexa container ships with optional satellite GPS, door-seal tamper sensors, and
          real-time cold-chain logging connected directly to your operations dashboard and EDI feed.
        </p>

        {/* Simulated Live Telemetry Cards */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0A2F6E]/70 p-4">
            <Globe2 className="h-5 w-5 text-[#2ECC87]" />
            <p className="mt-2 text-xs text-[#A7C1D5]">Active Vessel Sync</p>
            <p className="mt-0.5 text-xl font-bold">1,284 TEU</p>
            <p className="mt-1 text-[11px] text-[#2ECC87]">99.4% signal uptime</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A2F6E]/70 p-4">
            <Thermometer className="h-5 w-5 text-[#FFD22E]" />
            <p className="mt-2 text-xs text-[#A7C1D5]">Cold-Chain Range</p>
            <p className="mt-0.5 text-xl font-bold">+4.0°C ±0.2</p>
            <p className="mt-1 text-[11px] text-[#FFD22E]">GDP pharma verified</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0A2F6E]/70 p-4">
            <ShieldCheck className="h-5 w-5 text-[#FF9500]" />
            <p className="mt-2 text-xs text-[#A7C1D5]">Predictive Delay AI</p>
            <p className="mt-0.5 text-xl font-bold">−32% Holds</p>
            <p className="mt-1 text-[11px] text-[#A7C1D5]">Pre-arrival customs alerts</p>
          </div>
        </div>

        {/* Simulated Route Telemetry Bar */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-[#071B3E] p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-white">CNSHA · Shanghai</span>
            <span className="rounded-full bg-[#FF9500]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#FF9500]">
              Suez Corridor · 18.4 kts
            </span>
            <span className="font-semibold text-white">NLRTM · Rotterdam</span>
          </div>
          <div className="relative mt-3 h-2 w-full overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#7B61FF] via-[#FF9500] to-[#FFD22E]" />
          </div>
          <p className="mt-2.5 text-[11px] text-[#A7C1D5]">
            Next automated webhook event: EU ICS2 Customs Pre-Clearance · ETA Jan 06, 2027
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 cursor-pointer"
          >
            Close Preview
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenTracking();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFD22E] px-6 py-2.5 text-sm font-bold text-[#012255] transition hover:bg-[#ffc600] cursor-pointer"
          >
            Open Live Waybill Tracker <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
