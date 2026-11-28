'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Images } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { Lightbox } from '@/components/ui/Lightbox';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { whatsappLink, waMessages } from '@/lib/whatsapp';
import type { Product } from '@/types';
import { fadeUp } from '@/animations/variants';

export function ProductCard({ product }: { product: Product }) {
  const images = product.images?.length ? product.images : [product.image];
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <motion.article variants={fadeUp} className="group flex flex-col">
        <button
          type="button"
          onClick={() => setLightbox(0)}
          aria-label={`View ${images.length} photos of ${product.name}`}
          className="media block aspect-[4/5] w-full"
        >
          <SmartImage
            src={images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="scale-[1.02] object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
          />
          {images[1] && (
            <SmartImage
              src={images[1]}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="scale-[1.02] object-cover opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
            />
          )}
          <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink/75 backdrop-blur">
            {product.category.replace(' Karwa', '')}
          </span>
          {images.length > 1 && (
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-clay-dark/70 px-3 py-1 text-[11px] text-paper backdrop-blur">
              <Images className="h-3.5 w-3.5" />
              {images.length} photos
            </span>
          )}
        </button>

        <div className="mt-5">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-[1.75rem] leading-tight text-ink">{product.name}</h3>
            {product.nameHindi && <p className="shrink-0 font-hindi text-sm text-ink/65">{product.nameHindi}</p>}
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{product.tagline}</p>
        </div>
        <a
          href={whatsappLink(waMessages.product(product.name))}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline mt-5 self-start"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#1DA851]" />
          Ask price &amp; availability
        </a>
      </motion.article>

      <Lightbox
        title={product.name}
        images={images.map((src, i) => ({ src, alt: `${product.name} — photo ${i + 1}` }))}
        index={lightbox}
        onIndexChange={setLightbox}
      />
    </>
  );
}
