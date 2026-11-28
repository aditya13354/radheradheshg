'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { whatsappLink, waMessages } from '@/lib/whatsapp';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  // Keep `initial` identical on server and client; only the timing changes for reduced motion.
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.9, delay, ease },
  });

  return (
    <section className="relative pt-[var(--nav-h)]">
      <div className="container-px grid gap-x-8 pb-16 pt-6 sm:pb-20 md:min-h-[calc(100svh-var(--nav-h))] md:grid-cols-12 md:grid-rows-[auto_1fr_auto] lg:pt-10">
        <motion.div {...rise(0)} className="flex flex-wrap items-center gap-x-5 gap-y-3 md:col-span-7 md:row-start-1 md:pt-4">
          <span className="chip border-maroon/20 bg-maroon/[0.04] text-maroon">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-maroon" />
            Now taking orders for the 2027 festive season
          </span>
          <span className="text-xs uppercase tracking-[0.16em] text-ink/50">Village Ugrah &middot; Saharanpur, U.P.</span>
        </motion.div>

        <motion.h1
          {...rise(0.08)}
          className="mt-8 font-display text-[3.1rem] leading-[0.94] tracking-[-0.02em] text-ink sm:text-[4.5rem] md:col-span-7 md:row-start-2 md:mt-0 md:self-end md:pt-12 lg:pr-6 lg:text-[5.75rem] xl:text-[6.75rem]"
        >
          Clay Karwas, shaped and painted by{' '}
          <span className="italic text-maroon">the women of Ugrah.</span>
        </motion.h1>

        <motion.figure
          initial={{ clipPath: 'inset(14% 0% 0% 0% round 1.25rem)', opacity: 0.4 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 1.25rem)', opacity: 1 }}
          transition={reduce ? { duration: 0 } : { duration: 1.3, ease }}
          className="relative mt-8 md:col-span-5 md:col-start-8 md:row-span-3 md:row-start-1 md:mt-0"
        >
          <div className="media aspect-[6/5] sm:aspect-[4/5] md:aspect-auto md:h-full md:min-h-[34rem]">
            <SmartImage
              src="/images/hero/hero-karwa.jpg"
              alt="Handcrafted red clay Karwa with golden lace and colourful tassels on a brass stand, surrounded by diyas and marigolds"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
          <figcaption className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-xl bg-paper/90 px-4 py-3 text-xs text-ink/70 backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-auto sm:gap-6">
            <span className="font-medium text-ink">Paramparik Lal Karwa</span>
            <span>Hand-painted natural clay</span>
          </figcaption>
        </motion.figure>

        <motion.div
          {...rise(0.18)}
          className="mt-8 grid gap-8 md:col-span-7 md:row-start-3 md:mt-10 md:border-t md:border-ink/15 md:pt-8 lg:mt-14 sm:grid-cols-2"
        >
          <p className="max-w-sm text-base leading-relaxed text-ink/70 sm:text-[17px]">
            Radhe Radhe is a self help group of rural women making festive Mitti Karwas
            for Karwa Chauth &mdash; for families, shops, wedding planners and brands
            across India.
          </p>
          <div className="flex flex-col items-start gap-5">
            <a
              href={whatsappLink(waMessages.catalogue)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              Get the catalogue on WhatsApp
              <ArrowUpRight className="arrow h-4 w-4" />
            </a>
            <Link href="/products" className="link-underline">
              Browse the collection
              <ArrowRight className="arrow h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
