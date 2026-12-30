'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ChevronRight, Play } from 'lucide-react';
import DemoModal from '@/components/DemoModal';
import { useRouter } from 'next/navigation';

export default function TechFeatureBand() {
  const [demoOpen, setDemoOpen] = useState(false);
  const router = useRouter();

  return (
    <section className="w-full overflow-hidden bg-[#012255] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Layered Composite Imagery (Movexa Shot 1) */}
          <div className="relative lg:col-span-6 lg:pr-8">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <Image
                src="/images/tech-truck.jpg"
                alt="Cobalt-blue freight semi-truck driving through atmospheric rain"
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#01163A]/90 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-6 left-6 right-6 lg:right-40">
                <p className="font-display text-2xl uppercase leading-none tracking-tight text-white sm:text-3xl">
                  PINPOINT DELIVERY
                  <br />
                  ACCURACY AND SAFETY
                </p>
              </div>
            </div>

            {/* Overlapping White Hardware Partner Card — crisp vertical centering on desktop, clean row below on mobile/tablet */}
            <div className="mt-4 flex flex-row items-center gap-4 rounded-2xl bg-white p-4 text-[#012255] shadow-2xl lg:absolute lg:right-0 lg:top-1/2 lg:z-20 lg:mt-0 lg:w-52 lg:-translate-y-1/2 lg:flex-col lg:items-stretch lg:gap-0">
              <div className="hidden items-center justify-between text-[11px] font-semibold text-slate-500 lg:flex">
                <span>Collaborated with</span>
                <ArrowUpRight className="h-4 w-4 text-[#012255]" />
              </div>
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl lg:mx-auto lg:my-3 lg:h-24 lg:w-24">
                <Image
                  src="/images/iot-tracker.jpg"
                  alt="Matte black IoT GPS cargo container sensor device"
                  fill
                  sizes="96px"
                  className="object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-slate-500 lg:hidden">
                  <span>Collaborated with</span>
                  <ArrowUpRight className="h-4 w-4 text-[#012255]" />
                </div>
                <p className="font-display text-lg uppercase leading-[0.98] text-[#012255]">
                  TECH CRAFTED BY
                  <br />
                  CLEAR VISION
                </p>
              </div>
            </div>
          </div>

          {/* Right Text & CTAs */}
          <div className="lg:col-span-6 lg:pl-6">
            <h2 className="font-display text-4xl uppercase leading-[0.94] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
              POWERED BY NEXT
              <br />
              GEN CARGO SHIPPING
              <br />
              TECHNOLOGY
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#C8DAEE]">
              Experience faster, safer, and smarter deliveries with predictive port-delay AI, live
              container sensor telemetry, and automated customs webhooks integrated into your ERP
              stack.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FFD22E] px-7 py-3.5 text-sm font-bold text-[#012255] shadow-lg transition hover:bg-[#ffc600]"
              >
                Get Free Quote <ChevronRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="group inline-flex items-center gap-3 text-sm font-semibold text-white transition hover:text-[#FFD22E] cursor-pointer"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#012255] shadow-lg transition group-hover:scale-105 group-hover:bg-[#FFD22E]">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
                Watch a Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        onOpenTracking={() => router.push('/tracking?id=MVX-904821')}
      />
    </section>
  );
}
