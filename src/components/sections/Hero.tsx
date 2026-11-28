'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { whatsappLink, waMessages } from '@/lib/whatsapp';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative pt-28 sm:pt-32 lg:pt-36">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4 text-[11px] uppercase tracking-[0.2em] text-ink/55"
        >
          <span>Village Ugrah &middot; Saharanpur, U.P.</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-maroon" />
            Now taking orders for the 2027 festive season
          </span>
        </motion.div>

        <div className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-14">
          <div className="flex flex-col lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
              className="heading-xl text-ink"
            >
              Clay Karwas, shaped and painted by{' '}
              <span className="italic text-maroon">the women of Ugrah.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="mt-auto grid gap-8 pt-10 sm:grid-cols-2 lg:pt-16"
            >
              <p className="max-w-sm text-base leading-relaxed text-ink/70">
                Radhe Radhe is a self help group of rural women making festive Mitti Karwas
                for Karwa Chauth &mdash; for families, shops, wedding planners and brands
                across India.
              </p>
              <div className="flex flex-col items-start gap-4">
                <a
                  href={whatsappLink(waMessages.catalogue)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Get the catalogue on WhatsApp
                </a>
                <Link href="/products" className="link-underline">
                  Browse the collection
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>

          <motion.figure
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <SmartImage
                src="/images/hero/hero-karwa.jpg"
                alt="Handcrafted red clay Karwa with golden lace and colourful tassels on a brass stand, surrounded by diyas and marigolds"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 flex justify-between text-xs text-ink/50">
              <span>Paramparik Lal Karwa</span>
              <span>Hand-painted natural clay</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
