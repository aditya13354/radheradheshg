'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { navLinks } from '@/lib/nav';
import { siteConfig } from '@/lib/site';
import { whatsappLink, waMessages } from '@/lib/whatsapp';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrollPosition(24);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500',
        open
          ? 'border-b border-transparent bg-clay-dark text-paper'
          : scrolled
            ? 'border-b border-ink/10 bg-paper/[0.94] text-ink backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent text-ink',
      )}
    >
      <nav className="container-px flex h-[var(--nav-h)] items-center justify-between gap-6" aria-label="Main">
        <Link href="/" className="-my-2 flex items-baseline gap-2.5 py-2" aria-label={`${siteConfig.name} — home`}>
          <span className="font-display text-[1.65rem] leading-none tracking-[-0.01em] sm:text-[1.85rem]">Radhe Radhe</span>
          <span className={cn('hidden font-hindi text-[13px] sm:inline', open ? 'text-marigold' : 'text-maroon')}>
            स्वयं सहायता समूह
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-[15px] transition-colors duration-200',
                    active ? 'text-ink' : 'text-ink/65 hover:text-ink',
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3.5 -bottom-0.5 h-px bg-maroon"
                      transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link href="/contact" className={cn('btn-primary hidden !min-h-[2.75rem] !px-5 sm:inline-flex', open && 'invisible')}>
            Enquire
            <ArrowUpRight className="arrow h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 flex h-11 items-center gap-3 rounded-full px-2 text-[15px] font-medium lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="hidden sm:inline">{open ? 'Close' : 'Menu'}</span>
            <span className="relative block h-3 w-6" aria-hidden>
              <span
                className={cn(
                  'absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-300',
                  open && 'translate-y-[5px] rotate-45',
                )}
              />
              <span
                className={cn(
                  'absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-transform duration-300',
                  open && '-translate-y-[5.5px] -rotate-45',
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex h-[calc(100dvh-var(--nav-h))] flex-col overflow-y-auto overscroll-contain bg-clay-dark text-paper lg:hidden"
          >
            <ul className="container-px flex flex-col pt-4">
              {[...navLinks, { label: 'Contact', href: '/contact' }].map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i + 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-paper/10"
                >
                  <Link
                    href={link.href}
                    aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span
                      className={cn(
                        'font-display text-[2.5rem] leading-none',
                        pathname.startsWith(link.href) ? 'italic text-marigold' : 'text-paper',
                      )}
                    >
                      {link.label}
                    </span>
                    <span className="text-xs tabular-nums text-paper/60">0{i + 1}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="container-px mt-auto pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-10">
              <a
                href={whatsappLink(waMessages.catalogue)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full bg-paper text-ink hover:bg-white"
              >
                Ask for the catalogue on WhatsApp
              </a>
              <p className="mt-4 text-center text-sm text-paper/60">
                or call{' '}
                <a href={`tel:+91${siteConfig.phones[0]}`} className="text-paper underline underline-offset-4">
                  +91 {siteConfig.phones[0]}
                </a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
