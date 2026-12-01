'use client';

import { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand } from 'lucide-react';
import { galleryItems } from '@/data/content';
import { SmartImage } from '@/components/ui/SmartImage';
import { Lightbox } from '@/components/ui/Lightbox';
import { cn } from '@/lib/utils';
import type { GalleryCategory } from '@/types';

const categories: (GalleryCategory | 'All')[] = [
  'All',
  'Traditional Karwa',
  'Premium Painted',
  'Swastik Karwa',
  'Designer Latkan',
  'Decorative',
  'Wax Diya',
  'Our Team',
  'Workshop',
  'Our Events',
];

export function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const choose = (cat: (typeof categories)[number]) => {
    setFilter(cat);
    const top = sectionRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter],
  );

  return (
    <section ref={sectionRef} className="container-px pb-20 pt-4 sm:pb-28">
      <div className="sticky top-[var(--nav-h)] z-30 -mx-5 bg-paper/90 px-5 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div role="toolbar" aria-label="Filter by category" className="no-scrollbar fade-x -mx-5 flex gap-2 overflow-x-auto px-5 py-2.5 sm:mx-0 sm:px-0 sm:py-4 sm:[mask-image:none]">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => choose(cat)}
              aria-pressed={filter === cat}
              className={cn(
                'inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm transition-colors duration-200',
                filter === cat
                  ? 'border-ink bg-ink text-paper'
                  : 'border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry grid */}
      <motion.div layout className="mt-6 columns-2 gap-3 sm:mt-10 sm:gap-5 lg:columns-3">
        <AnimatePresence>
          {filtered.map((item, index) => (
            <motion.button
              layout
              key={item.src}
              type="button"
              onClick={() => setLightbox(index)}
              aria-label={`Enlarge: ${item.alt}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group mb-4 block w-full break-inside-avoid text-left sm:mb-5"
            >
              <div
                className={cn(
                  'media w-full !rounded-xl sm:!rounded-media',
                  index % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square',
                )}
              >
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute right-4 top-4 hidden h-10 w-10 sm:flex items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <span className="mt-2 block text-[11px] uppercase tracking-[0.12em] text-ink/65 sm:mt-3 sm:text-xs sm:tracking-[0.14em]">{item.category}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <Lightbox
        images={filtered.map(({ src, alt }) => ({ src, alt }))}
        index={lightbox}
        onIndexChange={setLightbox}
      />
    </section>
  );
}
