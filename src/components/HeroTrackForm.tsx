'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ChevronRight } from 'lucide-react';

export default function HeroTrackForm() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase() || 'MVX-904821';
    router.push(`/tracking?id=${encodeURIComponent(cleaned)}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-md items-center gap-2 rounded-full border border-white/25 bg-[#011B44]/65 p-1.5 backdrop-blur-md"
    >
      <Search className="ml-3 h-4 w-4 shrink-0 text-[#FFD22E]" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Track waybill (e.g. MVX-904821)"
        aria-label="Waybill or container tracking number"
        className="min-w-0 flex-1 bg-transparent px-1.5 py-2 text-xs font-medium text-white placeholder:text-white/65 outline-none sm:text-sm"
      />
      <button
        type="submit"
        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFD22E] px-5 py-2.5 text-xs font-bold text-[#012255] transition hover:bg-[#ffc600] sm:text-sm cursor-pointer"
      >
        Track <ChevronRight className="h-4 w-4" />
      </button>
    </form>
  );
}
