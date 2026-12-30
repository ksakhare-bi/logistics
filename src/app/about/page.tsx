import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUpRight,
  Award,
  ShieldCheck,
  Globe2,
  Building2,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import { GLOBAL_HUBS } from '@/data/logistics-data';
import { buildPageMetadata } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us',
  description:
    'Learn about Movexa Global — IATA, FIATA, and AEO-certified international freight forwarder operating across 140+ countries and major deep-water hubs.',
  path: '/about',
});

const CERTIFICATIONS = [
  {
    code: 'IATA',
    title: 'Air Cargo Accredited',
    desc: 'Direct priority air-freight contracts and certified dangerous goods handling worldwide.',
    accent: '#FF9500',
  },
  {
    code: 'FIATA',
    title: 'Global Forwarder Member',
    desc: 'Standardized multimodal bills of lading and international trade compliance coverage.',
    accent: '#7B61FF',
  },
  {
    code: 'AEO',
    title: 'Authorized Economic Operator',
    desc: 'Trusted-trader customs status enabling faster green-lane inspections at EU & APAC ports.',
    accent: '#2ECC87',
  },
  {
    code: 'ISO 28000',
    title: 'Supply Chain Security',
    desc: 'Audited warehouse sealing, GPS container verification, and cold-chain risk management.',
    accent: '#0B45BF',
  },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-white">
      <PageHeader
        eyebrow="About Us"
        title="MOVING GLOBAL TRADE WITH PRECISION"
        description="A unified international freight forwarder built around transparent landed costs, licensed customs brokerage, and real-time operational accountability."
        accentColor="orange"
        ctaLabel="Partner With Us"
        ctaHref="/contact"
      />

      {/* Filllo Full-Bleed Dark Company Story & KPI Banner */}
      <section className="w-full bg-[#0B1426] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-sans text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                Discover Our Movexa
                <br />
                Shipment Company
              </h2>
              <div className="relative mt-7 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src="/images/port-workers.jpg"
                  alt="Two port logistics specialists wearing safety helmets inspecting shipping containers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-8">
              <p className="text-base leading-relaxed text-slate-300">
                Founded to eliminate the handoff gaps between ocean carriers, air charters, inland
                rail operators, and local customs offices, Movexa runs every shipment through one
                dedicated trade-lane desk and one live telemetry record.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
                Whether managing a single urgent pharma charter from Tokyo to Zurich or annual
                40ft high-cube allocations across Asia–Europe lanes, our team stays accountable
                from factory gate-out to consignee dock signature.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF9500] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FF9500]/25 transition hover:bg-[#e58600]"
              >
                Get an Appointment <ArrowUpRight className="h-4 w-4" />
              </Link>

              <div className="mt-10 grid grid-cols-3 gap-5 border-t border-white/15 pt-8">
                <div>
                  <p className="font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    140+
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-400">Countries</p>
                </div>
                <div>
                  <p className="font-sans text-3xl font-extrabold tracking-tight text-[#FFD22E] sm:text-4xl">
                    365K+
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-400">Customers</p>
                </div>
                <div>
                  <p className="font-sans text-3xl font-extrabold tracking-tight text-[#2ECC87] sm:text-4xl">
                    254+
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-400">Global Fleet</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Bleed Accreditations & Compliance */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B45BF]">
              <Award className="h-4 w-4" /> Compliance &amp; Standards
            </span>
            <h2 className="mt-2 font-display text-4xl uppercase leading-[0.95] tracking-tight text-[#012255] sm:text-5xl">
              CERTIFIED FOR COMPLEX GLOBAL TRADE
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((c) => (
              <div
                key={c.code}
                className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 transition hover:bg-white hover:shadow-md"
              >
                <div
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold text-white"
                  style={{ backgroundColor: c.accent }}
                >
                  <ShieldCheck className="h-3.5 w-3.5" /> {c.code}
                </div>
                <h3 className="mt-4 font-sans text-lg font-bold text-[#012255]">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Bleed Regional Hubs Directory */}
      <section className="w-full border-t border-slate-200/80 bg-[#F0F7FC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B45BF]">
                <Globe2 className="h-4 w-4" /> Port &amp; Terminal Presence
              </span>
              <h2 className="mt-2 font-display text-4xl uppercase leading-[0.95] tracking-tight text-[#012255] sm:text-5xl">
                OUR GLOBAL HUBS
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#012255] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B45BF]"
            >
              View Interactive Map <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {GLOBAL_HUBS.map((hub) => (
              <Link
                key={hub.id}
                href="/contact"
                className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl bg-[#012255] p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Image
                  src={hub.image}
                  alt={`${hub.city}, ${hub.country} — ${hub.hours}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#011B44]/95 via-[#012255]/45 to-[#011B44]/20"
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-[#012255] shadow-sm">
                    {hub.portCode}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition group-hover:bg-[#FFD22E] group-hover:text-[#012255]">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="relative z-10">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FFD22E]">
                    {hub.hours}
                  </p>
                  <h3 className="mt-1 font-display text-2xl uppercase leading-none tracking-tight text-white">
                    {hub.city}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-white/90">{hub.country}</p>
                  <p className="mt-2 text-xs leading-snug text-white/75">{hub.address}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Bleed Testimonials */}
      <section className="w-full bg-[#EEF6FC] py-20 lg:py-24 border-t border-[#012255]/10">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
          <TestimonialsCarousel />
        </div>
      </section>
    </div>
  );
}
