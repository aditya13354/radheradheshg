'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { collections } from '@/data/products';
import { SmartImage } from '@/components/ui/SmartImage';
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants';

export function CollectionsShowcase() {
  return (
    <section className="section container-px">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow">The collection</span>
          <h2 className="heading-lg mt-4 max-w-2xl text-ink">
            Six families of Karwa, <span className="italic">one pair of hands each.</span>
          </h2>
        </div>
        <Link href="/products" className="link-underline shrink-0">
          See all 16 designs
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
      >
        {collections.map((c, i) => (
          <motion.li key={c.slug} variants={fadeUp} className={i % 3 === 1 ? 'lg:mt-16' : ''}>
            <Link href="/products" className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <SmartImage
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-baseline gap-4">
                <span className="text-xs tabular-nums text-ink/40">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl text-ink transition-colors group-hover:text-maroon">
                    {c.name}
                  </h3>
                  <p className="mt-1 font-hindi text-sm text-ink/50">{c.nameHindi}</p>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/65">{c.description}</p>
                </div>
              </div>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
