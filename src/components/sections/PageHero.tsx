import Link from 'next/link';
import type { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="pt-[calc(var(--nav-h)+2.5rem)] sm:pt-[calc(var(--nav-h)+4rem)]">
      <div className="container-px">
        {eyebrow && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink/65">
            <Link href="/" className="-my-3 py-3 transition-colors hover:text-ink">Home</Link>
            <span aria-hidden className="text-ink/25">/</span>
            <span className="text-ink/70" aria-current="page">{eyebrow}</span>
          </nav>
        )}
        <div className="grid gap-8 border-b border-ink/15 pb-12 pt-8 sm:pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-10">
          <h1 className="font-display text-[3.25rem] leading-[0.95] tracking-[-0.02em] text-ink sm:text-7xl lg:col-span-8 lg:text-[6rem]">
            {title}
          </h1>
          {(subtitle || children) && (
            <div className="flex flex-col gap-8 self-end lg:col-span-4">
              {subtitle && <p className="max-w-md text-base leading-relaxed text-ink/65 sm:text-[17px]">{subtitle}</p>}
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
