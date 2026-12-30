import Link from 'next/link';
import { Truck, Phone, ShieldCheck } from 'lucide-react';
import BookingSummaryCard from '@/components/BookingSummaryCard';

export default function TrustBookingSection() {
  return (
    <section id="trust-booking" className="w-full bg-[#F0F7FC] py-20 lg:py-24">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Floating White Support Card — locked equal height with BookingSummaryCard */}
          <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-6 shadow-[0_18px_45px_rgba(1,34,85,0.08)] lg:col-span-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#012255] text-sm font-extrabold text-white ring-2 ring-[#DDF0FC]">
                  EB
                  <span
                    className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#2ECC87]"
                    aria-label="Online"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#012255]">Edward Blake</p>
                  <p className="text-xs text-slate-500">Customer Support, Movexa</p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <div className="inline-block rounded-2xl rounded-tl-sm bg-[#EEF6FC] px-4 py-3 text-sm font-medium text-[#012255]">
                  Hello sir, how can I help with your cargo today?
                </div>
                <div className="flex items-center gap-1 pl-2" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0B45BF]/40" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0B45BF]/60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0B45BF]/80" />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#DDF0FC] px-4 py-3 text-sm font-bold text-[#012255] transition hover:bg-[#012255] hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> Call and Book Cargo
              </Link>

              <p className="mt-3.5 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500">
                <ShieldCheck className="h-4 w-4 text-[#2ECC87]" aria-hidden="true" />
                Trusted by 60,000+ global shippers
              </p>
            </div>
          </div>

          {/* Center Headline & Social Proof Stack */}
          <div className="flex flex-col items-center justify-center px-2 py-4 text-center lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B45BF]">
              <Truck className="h-4 w-4" aria-hidden="true" /> Dropping on Home
            </span>
            <h2 className="mt-3 font-display text-3xl uppercase leading-[0.95] tracking-tight text-[#012255] sm:text-4xl lg:text-[2.65rem]">
              DELIVERING FAITH,
              <br />
              PEACE OF MIND, AND
              <br />
              UNPARALLELED QUALITY
            </h2>

            <div className="mt-7 inline-flex items-center gap-4 rounded-full bg-white px-5 py-2.5 shadow-sm">
              <div className="flex -space-x-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#012255] text-xs font-bold text-white">
                  ME
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#FF9500] text-xs font-bold text-white">
                  PR
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#7B61FF] text-xs font-bold text-white">
                  JA
                </span>
              </div>
              <span className="h-7 w-px bg-slate-200" aria-hidden="true" />
              <div className="text-left leading-tight">
                <p className="text-lg font-extrabold text-[#012255]">20K+</p>
                <p className="text-[11px] font-medium text-slate-500">Monthly Business Users</p>
              </div>
            </div>
          </div>

          {/* Right Floating Sky-Blue Total Booking Card */}
          <div className="lg:col-span-4">
            <BookingSummaryCard />
          </div>
        </div>
      </div>
    </section>
  );
}
