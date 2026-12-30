import type { Metadata } from 'next';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://movexaglobal.com';

export const SITE_NAME = 'Movexa Global';
export const SITE_SHORT_NAME = 'Movexa';
export const SITE_TITLE_DEFAULT =
  'Movexa Global — International Freight, Shipping & Logistics';
export const SITE_DESCRIPTION =
  'Enterprise international logistics combining air charter, ocean FCL/LCL shipping, intercontinental rail, cross-border trucking, bonded warehousing, customs brokerage, and real-time IoT tracking.';
export const SITE_EMAIL = 'ops@movexaglobal.com';
export const SITE_PHONE = '+1 (800) 482-7390';

export const OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Movexa Global — Bringing the world closer, one delivery at a time',
  type: 'image/png',
} as const;

export const SITE_KEYWORDS = [
  'international freight',
  'global logistics',
  'ocean freight FCL LCL',
  'air cargo charter',
  'intercontinental rail freight',
  'cross-border trucking',
  'bonded warehousing',
  'customs brokerage',
  'shipment tracking',
  'IoT container telemetry',
  'supply chain solutions',
  'Movexa Global',
];

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [
        {
          url: OG_IMAGE.url,
          alt: OG_IMAGE.alt,
        },
      ],
    },
  };
}
