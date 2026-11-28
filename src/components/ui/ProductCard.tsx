'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { whatsappLink, waMessages } from '@/lib/whatsapp';
import type { Product } from '@/types';
import { fadeUp } from '@/animations/variants';

export function ProductCard({ product }: { product: Product }) {
  const images = product.images?.length ? product.images : [product.image];
  const [active, setActive] = useState(0);
  const open = (i = 0) => {
    setActive(i);
    setLightbox(true);
  };
  const [lightbox, setLightbox] = useState(false);

  const safeActive = active % images.length;

  const prev = useCallback(
    () => setActive((i) => (i - 1 + images.length) % images.length),
    [images.length],
  );
  const next = useCallback(
    () => setActive((i) => (i + 1) % images.length),
    [images.length],
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, prev, next]);

  return (
    <>
      <motion.article variants={fadeUp} className="group flex flex-col">
        <button
          type="button"
          onClick={() => open(0)}
          aria-label={`View ${images.length} photos of ${product.name}`}
          className="relative block aspect-[4/5] w-full overflow-hidden bg-sand"
        >
          <SmartImage
            src={images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          />
          {images[1] && (
            <SmartImage
              src={images[1]}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
          {images.length > 1 && (
            <span className="absolute bottom-3 left-3 bg-paper/90 px-2 py-1 text-[11px] text-ink">
              {images.length} photos
            </span>
          )}
        </button>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl leading-tight text-ink">{product.name}</h3>
            {product.nameHindi && <p className="mt-1 font-hindi text-sm text-ink/45">{product.nameHindi}</p>}
          </div>
          <span className="mt-1.5 shrink-0 text-[11px] uppercase tracking-[0.15em] text-ink/45">
            {product.category.replace(' Karwa', '')}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink/65">{product.tagline}</p>
        <a
          href={whatsappLink(waMessages.product(product.name))}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline mt-4 self-start"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Ask price &amp; availability
        </a>
      </motion.article>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4"
          >
            <button
              type="button"
              onClick={() => setLightbox(false)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-ivory hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>

            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous photo"
                className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-ivory hover:bg-white/20"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <motion.div
              key={safeActive}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden ">
                <SmartImage
                  src={images[safeActive]}
                  alt={`${product.name} — photo ${safeActive + 1}`}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <p className="mt-3 text-center text-sm text-ivory/80">
                {product.name}
                {images.length > 1 && (
                  <span className="text-ivory/50"> · {safeActive + 1}/{images.length}</span>
                )}
              </p>
            </motion.div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next photo"
                className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-ivory hover:bg-white/20"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
