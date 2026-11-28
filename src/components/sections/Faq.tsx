'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { faqs } from '@/data/content';
import { cn } from '@/lib/utils';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section container-px">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="eyebrow">Before you write to us</span>
          <h2 className="heading-lg mt-4 text-ink">Common questions</h2>
        </div>
        <ul className="lg:col-span-7 lg:col-start-6">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <li key={faq.question} className="border-t border-ink/15 last:border-b">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-xl text-ink sm:text-2xl">{faq.question}</span>
                  <Plus className={cn('h-5 w-5 shrink-0 text-ink/50 transition-transform duration-300', isOpen && 'rotate-45')} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-6 text-base leading-relaxed text-ink/65">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
