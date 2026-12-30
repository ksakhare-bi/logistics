import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  accentColor?: 'yellow' | 'orange' | 'mint';
  ctaLabel?: string;
  ctaHref?: string;
}

const ACCENT_MAP = {
  yellow: 'text-[#FFD22E]',
  orange: 'text-[#FF9500]',
  mint: 'text-[#2ECC87]',
};

export default function PageHeader({
  eyebrow,
  title,
  description,
  accentColor = 'yellow',
  ctaLabel,
  ctaHref,
}: PageHeaderProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#012255] pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
      {/* Subtle architectural grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(11,69,191,0.35),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#A7C1D5]">
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-white/40" />
          <span className={ACCENT_MAP[accentColor]}>{eyebrow}</span>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="font-display text-[clamp(2.8rem,6vw,5rem)] uppercase leading-[0.94] tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C8DAEE] sm:text-lg">
              {description}
            </p>
          </div>

          {ctaLabel && ctaHref && (
            <Link
              href={ctaHref}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-[#FFD22E] px-6 py-3.5 text-sm font-bold text-[#012255] shadow-lg transition hover:bg-[#ffc600] lg:self-auto"
            >
              {ctaLabel} <ChevronRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
