import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function SuspendedContainerSection() {
  return (
    <section className="relative w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        {/* Shared inner bounds locked strictly to the exact width of LOGISTIC */}
        <div className="mx-auto w-full max-w-[1240px]">
          {/* Monumental Bold Orange Display Word — generous line-height so O, G, S, C curves never clip */}
          <div className="w-full text-center">
            <h2
              className="select-none font-sans text-[clamp(4rem,16.4vw,16.8rem)] font-extrabold uppercase leading-[1.02] tracking-[0.02em] text-[#FF9500]"
              aria-label="Logistic"
            >
              LOGISTIC
            </h2>
          </div>

          {/* Lower Split locked strictly INSIDE the left edge of L and right edge of C */}
          <div className="mt-4 grid grid-cols-1 items-center gap-8 lg:mt-2 lg:grid-cols-12 lg:gap-6">
            {/* Left Copy & CTAs — flush with the left edge of L */}
            <div className="lg:col-span-5 lg:pl-2">
              <h3 className="font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-[#111111] sm:text-5xl lg:text-[3.35rem]">
                Deliver Packages
                <br />
                in any Way
              </h3>
              <p className="mt-5 max-w-[390px] text-[15px] leading-relaxed text-[#52525B]">
                Enterprise ocean FCL/LCL, air charters, cross-border rail, and AEO-certified customs
                brokerage built for global manufacturers, exporters, and retail brands.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF9500] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FF9500]/25 transition hover:bg-[#e58600]"
                >
                  Book a Shipment <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#012255]/25 px-6 py-3.5 text-sm font-semibold text-[#012255] transition hover:border-[#012255] hover:bg-[#F0F7FC]"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            {/* Right Wide Orange Container — flush inside the right edge of C */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[700px] lg:-mt-4 lg:ml-auto lg:mr-0">
                <Image
                  src="/images/container-suspended.jpg"
                  alt="Corrugated orange international shipping container stamped with white world map"
                  fill
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
