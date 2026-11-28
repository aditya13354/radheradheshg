import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left', className, light }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <span className={cn('eyebrow', light && 'text-paper/50')}>{eyebrow}</span>}
      <h2 className={cn('heading-lg mt-4', light ? 'text-paper' : 'text-ink')}>{title}</h2>
      {subtitle && (
        <p className={cn('mt-5 max-w-2xl text-base leading-relaxed', align === 'center' && 'mx-auto', light ? 'text-paper/70' : 'text-ink/65')}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
