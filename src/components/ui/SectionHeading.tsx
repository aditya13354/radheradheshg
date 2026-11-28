import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
  light?: boolean;
  /** Render the subtitle beside the title on large screens. */
  split?: boolean;
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left', className, light, split }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        split ? 'grid gap-6 lg:grid-cols-12 lg:items-end' : 'max-w-3xl',
        align === 'center' && !split && 'mx-auto text-center',
        className,
      )}
    >
      <div className={cn(split && 'lg:col-span-7')}>
        {eyebrow && <span className={cn('eyebrow', light && 'text-paper/60')}>{eyebrow}</span>}
        <h2 className={cn('heading-lg mt-5', light ? 'text-paper' : 'text-ink')}>{title}</h2>
      </div>
      {subtitle && (
        <p
          className={cn(
            'max-w-xl text-base leading-relaxed sm:text-lg',
            split ? 'lg:col-span-4 lg:col-start-9 lg:pb-2' : 'mt-6',
            align === 'center' && !split && 'mx-auto',
            light ? 'text-paper/65' : 'text-ink/65',
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
