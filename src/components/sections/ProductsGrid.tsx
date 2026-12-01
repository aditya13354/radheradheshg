'use client';

import { useState, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';
import { staggerContainer } from '@/animations/variants';
import { cn } from '@/lib/utils';

const filters = [
  'All',
  'Traditional Karwa',
  'Premium Painted Karwa',
  'Swastik Karwa',
  'Designer Latkan Karwa',
  'Decorative Karwa',
  'Wax Diya',
] as const;

export function ProductsGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const sectionRef = useRef<HTMLElement>(null);

  const choose = (cat: (typeof filters)[number]) => {
    setFilter(cat);
    const top = sectionRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filtered = useMemo(
    () => (filter === 'All' ? products : products.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section ref={sectionRef} className="container-px pb-20 pt-4 sm:pb-28">
      <div className="sticky top-[var(--nav-h)] z-30 -mx-5 bg-paper/90 px-5 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div role="toolbar" aria-label="Filter by category" className="no-scrollbar fade-x -mx-5 flex gap-2 overflow-x-auto px-5 py-2.5 sm:mx-0 sm:px-0 sm:py-4 sm:[mask-image:none]">
          {filters.map((cat) => {
            const count = cat === 'All' ? products.length : products.filter((p) => p.category === cat).length;
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => choose(cat)}
                aria-pressed={active}
                className={cn(
                  'inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm transition-colors duration-200',
                  active ? 'border-ink bg-ink text-paper' : 'border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink',
                )}
              >
                {cat.replace(' Karwa', '')}
                <span className={cn('text-[11px] tabular-nums', active ? 'text-paper/60' : 'text-ink/65')}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={filter}
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="mt-6 grid gap-x-5 gap-y-14 sm:mt-10 sm:grid-cols-2 sm:gap-y-16 xl:grid-cols-3"
      >
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </motion.div>

      <p className="mt-20 max-w-xl border-l-2 border-maroon pl-5 text-[15px] leading-relaxed text-ink/65">
        We don&apos;t list prices online because they depend on design, finish and quantity. Every
        design can be made in your colours &mdash; just tell us what you have in mind.
      </p>
    </section>
  );
}
