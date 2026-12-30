import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageHeader from '@/components/PageHeader';
import TrackingPageClient from '@/components/TrackingPageClient';
import TechFeatureBand from '@/components/TechFeatureBand';
import { buildPageMetadata } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Live Tracking',
  description:
    'Track international ocean containers, air charters, and intercontinental rail freight in real time with IoT telemetry and customs milestones.',
  path: '/tracking',
});

export default function TrackingPage() {
  return (
    <div className="w-full bg-white">
      <PageHeader
        eyebrow="Tracking"
        title="LIVE SHIPMENT TRACKING & TELEMETRY"
        description="Real-time AIS vessel tracking, flight status, bonded customs pre-clearance events, and cold-chain IoT diagnostics in one dashboard."
        accentColor="mint"
      />

      <Suspense
        fallback={
          <div className="w-full bg-[#F0F7FC] py-20 text-center text-sm font-semibold text-[#012255]">
            Loading live tracking desk…
          </div>
        }
      >
        <TrackingPageClient />
      </Suspense>

      <TechFeatureBand />
    </div>
  );
}
