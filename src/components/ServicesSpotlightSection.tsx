import Link from 'next/link';
import Image from 'next/image';
import { Wrench, ChevronRight, ArrowUpRight } from 'lucide-react';

export default function ServicesSpotlightSection() {
  return (
    <section
      id="services-spotlight"
      className="w-full border-t border-slate-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-7 xl:grid-cols-[minmax(310px,365px)_minmax(0,1fr)_minmax(0,1fr)] xl:gap-8">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-between gap-8 md:col-span-2 lg:col-span-1 lg:py-2 lg:pr-2">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B45BF]">
                <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                Service &amp; Supports
              </span>
              <h2 className="mt-3 font-display text-[clamp(2.55rem,3.5vw,3.65rem)] uppercase leading-[0.94] tracking-[-0.01em] text-[#012255]">
                FAST PRECISION
                <br />
                CARGO DELIVERY
                <br />
                FOR EVERYONE
              </h2>
              <Link
                href="/services"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#FFD22E] px-6 py-3 text-sm font-bold text-[#012255] shadow-[0_10px_24px_rgba(255,210,46,0.32)] transition hover:bg-[#ffc600] hover:shadow-[0_12px_28px_rgba(255,210,46,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#012255] focus-visible:ring-offset-2"
              >
                Explore Services <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <p className="max-w-sm text-[15px] leading-relaxed text-[#012255]/75">
              We provide complete international logistics support from factory pickup and export
              packing to bonded warehousing and final-mile delivery.
            </p>
          </div>

          {/* Card 1: Charter Air Freight */}
          <article className="group relative flex min-h-[420px] w-full min-w-0 flex-col overflow-hidden rounded-[24px] bg-[#0B45BF] shadow-[0_20px_50px_rgba(1,34,85,0.12)] ring-1 ring-inset ring-white/10 sm:min-h-[460px] lg:min-h-[510px] xl:min-h-[550px]">
            <Image
              src="/images/air-freight.jpg"
              alt="Commercial white cargo jet with red engine nacelles climbing into vivid blue sky"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 35vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#011B44]/75 via-[#012255]/10 to-[#011B44]/70"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-1 flex-col items-center justify-between p-6 text-center sm:p-8">
              <h3 className="font-display text-3xl uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(1,27,68,0.45)] sm:text-4xl">
                CHARTER AIR FREIGHT
              </h3>
              <Link
                href="/contact?mode=air"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#012255] shadow-lg transition hover:bg-[#FFD22E] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD22E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#012255] sm:px-7 sm:py-3"
              >
                Book a Shipment <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Card 2: Continental Ocean Freight */}
          <article className="group relative flex min-h-[420px] w-full min-w-0 flex-col overflow-hidden rounded-[24px] bg-[#0B45BF] shadow-[0_20px_50px_rgba(1,34,85,0.12)] ring-1 ring-inset ring-white/10 sm:min-h-[460px] lg:min-h-[510px] xl:min-h-[550px]">
            <Image
              src="/images/ocean-freight.jpg"
              alt="Cobalt-blue shipping container hoisted diagonally by steel crane cables"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 35vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#011B44]/82 via-[#012255]/25 to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-bl from-[#011B44]/88 via-[#012255]/40 to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#011B44]/55 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div className="ml-auto max-w-[260px] text-right">
                <h3 className="font-display text-3xl uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(1,27,68,0.55)] sm:text-4xl">
                  CONTINENTAL
                  <br />
                  OCEAN FREIGHT
                </h3>
                <p className="mt-2.5 ml-auto max-w-[225px] text-xs font-medium leading-relaxed text-white/95 drop-shadow-[0_2px_8px_rgba(1,27,68,0.75)] sm:text-[13px]">
                  One customer can fill a full container load (FCL) or share LCL slots.
                </p>
              </div>
              <Link
                href="/contact?mode=shipping"
                aria-label="Request a continental ocean freight quote"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#012255] shadow-lg transition hover:scale-105 hover:bg-[#FFD22E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD22E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#012255]"
              >
                <ArrowUpRight
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
