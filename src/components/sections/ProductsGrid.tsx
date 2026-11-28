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
    <section className="container-px pb-24 sm:pb-32">
      <div className="sticky top-16 z-30 -mx-5 border-b border-ink/15 bg-paper/95 px-5 backdrop-blur sm:top-[72px] sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex gap-6 overflow-x-auto py-4 text-sm [scrollbar-width:none]">
          {filters.map((cat) => {
            const count = cat === 'All' ? products.length : products.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={cn(
                  'shrink-0 whitespace-nowrap transition-colors',
                  filter === cat ? 'text-ink underline decoration-maroon underline-offset-[10px]' : 'text-ink/50 hover:text-ink',
                )}
              >
                {cat.replace(' Karwa', '')}
                <sup className="ml-1 text-[10px] text-ink/40">{count}</sup>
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
        className="mt-12 grid gap-x-6 gap-y-16 sm:grid-cols-2 xl:grid-cols-3"
      >
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </motion.div>

      <p className="mt-20 max-w-xl text-sm leading-relaxed text-ink/55">
        We don&apos;t list prices online because they depend on design, finish and quantity. Every
        design can be made in your colours &mdash; just tell us what you have in mind.
      </p>
    </section>
  );
}
