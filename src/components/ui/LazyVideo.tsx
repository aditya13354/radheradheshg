'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface LazyVideoProps {
  src: string;
  poster: string;
  label: string;
  className?: string;
}

/**
 * Muted looping clip that only downloads and plays while on screen.
 * Shows the poster on slow connections, data-saver and reduced-motion.
 */
export function LazyVideo({ src, poster, label, className }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!el.src) el.src = src;
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className={cn('h-full w-full object-cover', className)}
    />
  );
}
