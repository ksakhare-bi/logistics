import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  MapPin,
  Box,
  Crosshair,
  ChevronRight,
  Truck,
  ArrowUpRight,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import FreightModesAccordion from '@/components/FreightModesAccordion';
import ProcessCarousel from '@/components/ProcessCarousel';
import { WAREHOUSE_FEATURES } from '@/data/logistics-data';
import { buildPageMetadata } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services',
  description:
    'Ocean FCL/LCL shipping, air cargo charter, intercontinental rail, cross-border trucking, bonded warehousing, and precision port handling.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <div className="w-full bg-white">
      <PageHeader
        eyebrow="Services"
        title="GLOBAL FREIGHT & LOGISTICS SERVICES"
        description="End-to-end multimodal transportation engineered for manufacturers, importers, and enterprise supply chains across 140+ countries."
        ctaLabel="Request Lane Quote"
        ctaHref="/contact"
      />

      {/* Filllo Full-Bleed Interactive 01–04 Transportation Services */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12">
            <div className="md:col-span-6">
              <h2 className="font-sans text-3xl font-extrabold leading-[1.08] tracking-tight text-[#012255] sm:text-4xl lg:text-5xl">
                Transportation
                <br />
                Services
              </h2>
            </div>
            <div className="md:col-span-6 md:text-right">
              <p className="ml-auto max-w-md text-sm leading-relaxed text-slate-600">
                Select any freight mode below to inspect transit windows, Incoterm coverage, and
                capacity across our major global business corridors.
              </p>
            </div>
          </div>

          <FreightModesAccordion />
        </div>
      </section>

      {/* Filllo Full-Bleed Powerful Features of Movexa Warehouse */}
      <section className="w-full border-t border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-12">
            <div className="md:col-span-6">
              <h2 className="font-sans text-3xl font-extrabold leading-[1.08] tracking-tight text-[#012255] sm:text-4xl lg:text-[2.75rem]">
                Powerful Features of
                <br />
                Movexa Warehouse
              </h2>
            </div>
            <div className="md:col-span-6">
              <p className="max-w-lg text-sm leading-relaxed text-slate-600 md:ml-auto">
                From bonded storage and export crating to automated customs compliance and risk
                insurance, every facility runs on unified warehouse telemetry.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WAREHOUSE_FEATURES.map((feat) => (
              <div
                key={feat.id}
                className="rounded-2xl border border-slate-200/70 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-sm"
                  style={{ backgroundColor: feat.accent }}
                >
                  {feat.icon === 'shield' && <ShieldCheck className="h-6 w-6" />}
                  {feat.icon === 'pin' && <MapPin className="h-6 w-6" />}
                  {feat.icon === 'box' && <Box className="h-6 w-6" />}
                </div>
                <h3 className="mt-5 font-sans text-xl font-bold text-[#012255]">{feat.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Movexa Full-Bleed Precision Handling Showcase */}
      <section className="w-full bg-[#EEF6FC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B45BF]">
                <Crosshair className="h-4 w-4" /> Optimized Handling
              </span>
              <h2 className="mt-2.5 font-display text-4xl uppercase leading-[0.94] tracking-tight text-[#012255] sm:text-5xl">
                PRECISION HANDLING
                <br />
                FOR ACCURATE PRODUCT
                <br />
                DELIVERY
              </h2>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#FFD22E] px-6 py-3 text-sm font-bold text-[#012255] shadow-md transition hover:bg-[#ffc600]"
              >
                Schedule Pickup <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:col-span-6 lg:justify-end">
              <p className="max-w-[230px] text-sm leading-relaxed text-[#012255]/80">
                Our warehouse system ensures safe, accurate, and on-time global dispatch of every
                pallet and container.
              </p>
              <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_14px_35px_rgba(1,34,85,0.08)]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#012255] text-[#FFD22E]">
                  <Truck className="h-6 w-6" />
                </div>
                <div className="leading-tight">
                  <p className="font-display text-3xl text-[#012255]">99.4%</p>
                  <p className="text-xs font-semibold text-slate-500">On-Time Dispatch Rate</p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#2ECC87]">
                    ISO 28000 Security Verified
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ProcessCarousel />
        </div>
      </section>

      {/* Clean Full-Bleed CTA Strip */}
      <section className="w-full bg-[#0B1426] py-16 text-white">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-6 sm:px-10 md:flex-row md:items-center lg:px-14">
          <div>
            <h2 className="font-display text-3xl uppercase tracking-tight sm:text-4xl">
              NEED A CUSTOM FREIGHT ALLOCATION?
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Speak directly with our ocean, air charter, or customs brokerage specialists.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FF9500] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#e58600]"
          >
            Get Free Quote <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
