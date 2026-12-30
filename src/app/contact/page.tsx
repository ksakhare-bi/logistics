import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import WorldMapHubs from '@/components/WorldMapHubs';
import { buildPageMetadata } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact & Global Hubs',
  description:
    'Request international freight quotes, bonded customs clearance, or connect with Movexa regional port hubs in New York, Rotterdam, Dubai, Singapore, and Tokyo.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="w-full bg-[#0B1426] text-white">
      {/* Full-Bleed Filllo Dark Contact Hero + Floating White Form Card */}
      <section className="relative w-full overflow-hidden bg-[#0B1426] pt-28 pb-16 sm:pt-32 lg:pb-24">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(4.5rem,13vw,12rem)] uppercase tracking-widest text-white/[0.03]"
        >
          GLOBAL NETWORK
        </p>

        <div className="relative z-10 mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Contact Details */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#FFD22E]">
                24/7 Regional Freight Desks
              </span>
              <h1 className="mt-4 font-sans text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                We provide
                <br />
                future of delivery
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300">
                Speak directly with our regional freight specialists for spot container
                allocations, bonded customs clearance, or annual contract trade lane rates.
              </p>

              <div className="mt-9 space-y-5">
                <a
                  href="mailto:ops@movexaglobal.com"
                  className="group flex items-center gap-4 text-white transition hover:text-[#2ECC87]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2ECC87]/15 text-[#2ECC87] transition group-hover:bg-[#2ECC87] group-hover:text-[#0B1426]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Email</p>
                    <p className="text-base font-bold">ops@movexaglobal.com</p>
                  </div>
                </a>

                <a
                  href="tel:+18004827390"
                  className="group flex items-center gap-4 text-white transition hover:text-[#7B61FF]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#7B61FF]/15 text-[#7B61FF] transition group-hover:bg-[#7B61FF] group-hover:text-white">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Phone number</p>
                    <p className="text-base font-bold">+1 (800) 482-7390</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-white">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF9500]/15 text-[#FF9500]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Global Headquarters</p>
                    <p className="text-base font-bold">
                      4621 Portside Ave, NY Harbor · Maasvlakte Blvd, Rotterdam
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Floating Pure White Form Card */}
            <div className="lg:col-span-6 lg:pl-10">
              <Suspense
                fallback={
                  <div className="rounded-3xl bg-white p-8 text-center text-sm font-semibold text-[#012255] shadow-2xl">
                    Loading quote request form…
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>

          {/* Interactive Dotted World Map + Violet Hub Tooltip */}
          <div className="mt-16 border-t border-white/10 pt-10">
            <h2 className="font-display text-3xl uppercase tracking-tight text-white sm:text-4xl">
              Explore Our Global Port Hubs
            </h2>
            <WorldMapHubs />
          </div>
        </div>
      </section>
    </div>
  );
}
