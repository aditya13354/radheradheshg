import type { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="pt-28 sm:pt-36">
      <div className="container-px">
        {eyebrow && (
          <div className="border-b border-ink/15 pb-4 text-[11px] uppercase tracking-[0.2em] text-ink/55">{eyebrow}</div>
        )}
        <div className="grid gap-8 pb-4 pt-10 lg:grid-cols-12 lg:pt-14">
          <h1 className="heading-xl text-ink lg:col-span-8">{title}</h1>
          {subtitle && (
            <p className="max-w-md self-end text-base leading-relaxed text-ink/65 lg:col-span-4">{subtitle}</p>
          )}
        </div>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
