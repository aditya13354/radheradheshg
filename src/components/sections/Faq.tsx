'use client';

import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '@/data/content';
import { cn } from '@/lib/utils';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="section container-px">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)]">
            <span className="eyebrow">Before you write to us</span>
            <h2 className="heading-lg mt-5 text-ink">Common questions</h2>
          </div>
        </div>
        <ul className="lg:col-span-7 lg:col-start-6">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            return (
              <li key={faq.question} className="border-t border-ink/15 last:border-b">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <span
                      className={cn(
                        'font-display text-2xl leading-snug transition-colors duration-300 sm:text-[1.85rem]',
                        isOpen ? 'text-maroon' : 'text-ink group-hover:text-maroon',
                      )}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                        isOpen ? 'rotate-45 border-maroon bg-maroon text-paper' : 'border-ink/15 text-ink/65 group-hover:border-ink/40',
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    'grid transition-[grid-template-rows,opacity] duration-500 ease-out',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-8 text-base leading-relaxed text-ink/65">{faq.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
