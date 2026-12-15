"use client";
import { useRef } from "react";
import Image from "next/image";

export interface CarouselItem {
  id: string;
  name: string;
  imageUrl: string;
  amazonUrl: string;
  chips: string[];
}

export function ProductCarousel({ items }: { items: CarouselItem[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  return (
    <div className="relative">
      <button type="button" onClick={() => scroll(-1)} aria-label="Previous products" className="hidden sm:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center rounded-full bg-white border border-border shadow-card text-ink hover:text-cta">&lsaquo;</button>
      <ul ref={ref} className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:thin]">
        {items.map((it) => (
          <li key={it.id} className="snap-start shrink-0 w-[240px] rounded-card border border-border bg-surface overflow-hidden flex flex-col">
            <a href={it.amazonUrl} target="_blank" rel="noopener noreferrer sponsored" aria-label={`View ${it.name} on Amazon`} className="group relative block h-44 bg-white">
              <Image src={it.imageUrl} alt={it.name} fill sizes="240px" className="object-contain p-3 transition-transform duration-300 group-hover:scale-110" />
            </a>
            <div className="p-4 flex flex-col flex-1">
              <a href={it.amazonUrl} target="_blank" rel="noopener noreferrer sponsored" className="font-semibold text-sm text-ink hover:text-cta line-clamp-3 mb-3">{it.name}</a>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {it.chips.slice(0, 2).map((c, i) => (
                  <span key={i} className="mf-spec text-[11px] px-2 py-0.5 rounded border border-border text-ink-secondary">{c}</span>
                ))}
              </div>
              <a href={it.amazonUrl} target="_blank" rel="noopener noreferrer sponsored" className="mt-auto inline-flex justify-center rounded-btn bg-cta hover:bg-cta-dark text-white text-xs font-semibold px-3 py-2 transition-colors">Check price on Amazon</a>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => scroll(1)} aria-label="Next products" className="hidden sm:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center rounded-full bg-white border border-border shadow-card text-ink hover:text-cta">&rsaquo;</button>
    </div>
  );
}
