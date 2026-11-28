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
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || open ? 'border-b border-ink/10 bg-paper/90 backdrop-blur-md' : 'border-b border-transparent',
      )}
    >
      <nav className="container-px flex h-16 items-center justify-between sm:h-[72px]" aria-label="Main">
        <Link href="/" className="group flex items-baseline gap-2.5" aria-label={siteConfig.name}>
          <span className="font-display text-xl tracking-tight text-ink sm:text-2xl">Radhe Radhe</span>
          <span className="hidden font-hindi text-xs text-maroon sm:inline">स्वयं सहायता समूह</span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'relative text-sm transition-colors',
                    active ? 'text-ink' : 'text-ink/60 hover:text-ink',
                  )}
                >
                  {link.label}
                  {active && <span className="absolute -bottom-1.5 left-0 h-px w-full bg-maroon" />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-primary hidden !py-2.5 sm:inline-flex">
            Enquire
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 items-center text-sm font-medium text-ink lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-[calc(100dvh-64px)] bg-paper lg:hidden"
          >
            <ul className="container-px flex flex-col pt-6">
              {[...navLinks, { label: 'Contact', href: '/contact' }].map((link, i) => (
                <li key={link.href} className="border-b border-ink/10">
                  <Link href={link.href} className="flex items-baseline justify-between py-5">
                    <span className="font-display text-3xl text-ink">{link.label}</span>
                    <span className="text-xs text-ink/40">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="container-px mt-8">
              <a
                href={whatsappLink(waMessages.catalogue)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full"
              >
                Ask for the catalogue on WhatsApp
              </a>
              <p className="mt-4 text-center text-sm text-ink/60">
                or call <a href={`tel:+91${siteConfig.phones[0]}`} className="text-ink underline underline-offset-4">+91 {siteConfig.phones[0]}</a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
