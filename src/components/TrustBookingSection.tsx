import Link from 'next/link';
import Image from 'next/image';
import { Truck, Phone, ShieldCheck } from 'lucide-react';
import BookingSummaryCard from '@/components/BookingSummaryCard';

export default function TrustBookingSection() {
  return (
    <section id="trust-booking" className="w-full bg-[#F0F7FC] py-16 lg:py-20">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[310px_1fr_320px] lg:gap-10 xl:grid-cols-[340px_1fr_350px] xl:gap-14">
          {/* Left Compact White Support Card (exact Movexa proportions) */}
          <div className="rounded-2xl bg-white p-6 shadow-[0_14px_40px_rgba(1,34,85,0.06)]">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#EEF6FC]">
                <Image
                  src="/images/avatar-edward.jpg"
                  alt="Edward Blake, Customer Support at Movexa"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-[15px] font-bold leading-tight text-[#012255]">Edward Blake</p>
                <p className="mt-0.5 text-xs text-slate-500">Customer Support, Movexa</p>
              </div>
            </div>

            {/* Speech Bubble with subtle tail */}
            <div className="relative mt-5 inline-block rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-2.5 text-[13px] font-medium text-[#012255]">
              How can we move your cargo today?
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-5 h-3 w-3 rotate-45 border-b border-r border-slate-200/80 bg-[#F8FAFC]"
              />
            </div>

            <Link
              href="/contact"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C2EBFC] px-4 py-3 text-sm font-bold text-[#012255] transition hover:bg-[#012255] hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> Book a Freight Desk Call
            </Link>

            <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#012255]/85">
              <ShieldCheck className="h-4 w-4 shrink-0 fill-[#012255] text-white" aria-hidden="true" />
              Trusted by 60,000+ global shippers
            </p>
          </div>

          {/* Center Wide Headline & Open Social Proof Stack (NO cramped pill box!) */}
          <div className="flex flex-col items-center px-2 py-4 text-center">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#012255]">
              <Truck className="h-4 w-4 text-[#012255]" aria-hidden="true" /> Door-to-Door Global Freight
            </span>

            <h2 className="mt-4 font-display text-[clamp(2.2rem,3.6vw,3.35rem)] uppercase leading-[1.12] tracking-[0.005em] text-[#012255]">
              DELIVERING FAITH, PEACE OF MIND,
              <br className="hidden sm:block" /> AND UNPARALLELED QUALITY
            </h2>

            <div className="mt-7 flex items-center gap-5">
              <div className="flex items-center gap-2">
                <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-white shadow-sm">
                  <Image src="/images/avatar-martin.jpg" alt="Martin Edwards" fill sizes="44px" className="object-cover" />
                </div>
                <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-white shadow-sm">
                  <Image src="/images/avatar-priya.jpg" alt="Hana Sato" fill sizes="44px" className="object-cover" />
                </div>
                <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-white shadow-sm">
                  <Image src="/images/avatar-james.jpg" alt="James Atkinson" fill sizes="44px" className="object-cover" />
                </div>
              </div>

              <span className="h-10 w-px bg-[#012255]/25" aria-hidden="true" />

              <div className="text-left leading-tight">
                <p className="font-sans text-2xl font-extrabold text-[#012255]">20K+</p>
                <p className="text-xs font-semibold text-[#012255]/75">Active Shippers</p>
              </div>
            </div>
          </div>

          {/* Right Compact Sky-Blue Total Booking Card */}
          <BookingSummaryCard />
        </div>
      </div>
    </section>
  );
}
