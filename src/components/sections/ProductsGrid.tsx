'use client';

import { useState, useMemo } from 'react';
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
] as const;

export function ProductsGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');

  const filtered = useMemo(
    () => (filter === 'All' ? products : products.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section className="container-px pb-20 pt-4 sm:pb-28">
      <div className="sticky top-[var(--nav-h)] z-30 -mx-5 bg-paper/90 px-5 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div role="toolbar" aria-label="Filter by category" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-4">
          {filters.map((cat) => {
            const count = cat === 'All' ? products.length : products.filter((p) => p.category === cat).length;
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={active}
                className={cn(
                  'inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors duration-200',
                  active ? 'border-ink bg-ink text-paper' : 'border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink',
                )}
              >
                {cat.replace(' Karwa', '')}
                <span className={cn('text-[11px] tabular-nums', active ? 'text-paper/55' : 'text-ink/35')}>{count}</span>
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
        className="mt-10 grid gap-x-5 gap-y-16 sm:grid-cols-2 xl:grid-cols-3"
      >
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </motion.div>

      <p className="mt-20 max-w-xl border-l-2 border-maroon pl-5 text-[15px] leading-relaxed text-ink/60">
        We don&apos;t list prices online because they depend on design, finish and quantity. Every
        design can be made in your colours &mdash; just tell us what you have in mind.
      </p>
    </section>
  );
}
