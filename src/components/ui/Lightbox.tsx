'use client';

import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { cn } from '@/lib/utils';

export interface LightboxImage {
  src: string;
  alt: string;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
  title?: string;
}

/** Accessible full-screen photo viewer with keyboard, swipe, arrow and thumbnail navigation. */
export function Lightbox({ images, index, onIndexChange, title }: LightboxProps) {
  const open = index !== null && images.length > 0;
  const current = open ? index % images.length : 0;
  const closeRef = useRef<HTMLButtonElement>(null);
  // A swipe ends with a click on the backdrop; this flag stops that click from closing the viewer.
  const swiped = useRef(false);
  const multiple = images.length > 1;

  const close = useCallback(() => onIndexChange(null), [onIndexChange]);
  const go = useCallback(
    (delta: number) => onIndexChange((current + delta + images.length) % images.length),
    [current, images.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      previous?.focus();
    };
  }, [open, close, go]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title ?? images[current].alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => {
            if (swiped.current) {
              swiped.current = false;
              return;
            }
            close();
          }}
          className="fixed inset-0 z-[90] flex flex-col overscroll-contain bg-clay-dark pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] text-paper"
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <p className="truncate text-sm text-paper/70">
              {title && <span className="text-paper">{title}</span>}
              {multiple && (
                <span className="ml-3 tabular-nums text-paper/60">
                  {current + 1} / {images.length}
                </span>
              )}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/20 transition-colors hover:bg-paper hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              drag={multiple ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragStart={() => {
                swiped.current = true;
              }}
              onDragEnd={(_, info) => {
                setTimeout(() => {
                  swiped.current = false;
                }, 0);
                if (info.offset.x < -60 || info.velocity.x < -500) go(1);
                else if (info.offset.x > 60 || info.velocity.x > 500) go(-1);
              }}
              className="relative h-full w-full max-w-5xl cursor-grab select-none active:cursor-grabbing [&_img]:pointer-events-none"
            >
              <SmartImage src={images[current].src} alt={images[current].alt} fill sizes="90vw" className="object-contain" />
            </motion.div>

            {multiple && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 backdrop-blur transition-colors hover:bg-paper hover:text-ink sm:left-6 sm:flex"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 backdrop-blur transition-colors hover:bg-paper hover:text-ink sm:right-6 sm:flex"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          <div className="px-5 pb-5 pt-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
            <p className="mx-auto max-w-2xl text-center text-sm text-paper/60">{images[current].alt}</p>
            {multiple && images.length <= 12 && (
              <div className="no-scrollbar mx-auto mt-4 flex max-w-full justify-center gap-2 overflow-x-auto">
                {images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => onIndexChange(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={i === current}
                    className={cn(
                      'relative h-12 w-12 shrink-0 overflow-hidden rounded-lg transition-opacity sm:h-14 sm:w-14',
                      i === current ? 'opacity-100 ring-2 ring-paper' : 'opacity-45 hover:opacity-80',
                    )}
                  >
                    <SmartImage src={img.src} alt="" fill sizes="56px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
