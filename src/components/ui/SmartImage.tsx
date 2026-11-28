'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface SmartImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

const MAX_RETRIES = 2;

/**
 * Wraps next/image with a graceful decorative fallback. Failed loads (common on
 * patchy mobile data) are retried a couple of times, and again when the device
 * comes back online, before the placeholder is shown for good.
 */
export function SmartImage({
  src,
  alt,
  fill,
  width,
  height,
  className,
  sizes,
  priority,
}: SmartImageProps) {
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!error) return;
    const retry = () => {
      setError(false);
      setAttempt((a) => a + 1);
    };
    window.addEventListener('online', retry);
    return () => window.removeEventListener('online', retry);
  }, [error]);

  const handleError = () => {
    if (attempt < MAX_RETRIES) {
      setTimeout(() => setAttempt((a) => a + 1), 1500 * (attempt + 1));
    } else {
      setError(true);
    }
  };

  if (error) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex items-center justify-center bg-gradient-to-br from-maroon-100 via-ivory to-gold-100 text-center dark:from-maroon-800 dark:via-maroon-900 dark:to-maroon-800',
          fill ? 'absolute inset-0 h-full w-full' : '',
          className,
        )}
        style={!fill ? { width, height } : undefined}
      >
        <span className="px-4 font-display text-sm text-maroon/50 dark:text-gold-200/60">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      key={attempt}
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      priority={priority}
      onError={handleError}
      className={className}
    />
  );
}
