import { Sparkles } from 'lucide-react';
import { MARQUEE_ITEMS } from '@/data/logistics-data';

export default function MarqueeStripSection() {
  return (
    <section
      className="w-full overflow-hidden bg-[#0B1426] py-5 text-white"
      aria-label="Core international logistics services ticker"
    >
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span
              className={`font-sans text-xl font-extrabold uppercase tracking-[0.14em] sm:text-2xl ${item.color}`}
            >
              {item.text}
            </span>
            <Sparkles className="h-5 w-5 shrink-0 text-white/80" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}
