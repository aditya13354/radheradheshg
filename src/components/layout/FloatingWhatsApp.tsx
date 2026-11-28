'use client';

import { useEffect, useState } from 'react';
import { whatsappLink, waMessages } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { cn } from '@/lib/utils';

export function FloatingWhatsApp() {
  const scrolled = useScrollPosition(600);
  const [footerInView, setFooterInView] = useState(false);

  // The footer carries its own WhatsApp CTA, so step aside when it is on screen.
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const visible = scrolled && !footerInView;

  return (
    <a
      href={whatsappLink(waMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        'fixed bottom-4 right-4 z-40 flex h-14 items-center gap-2.5 rounded-full bg-clay-dark pl-4 pr-5 text-[15px] font-medium text-paper shadow-premium ring-1 ring-paper/20 transition-all duration-500 ease-out hover:bg-maroon sm:bottom-8 sm:right-8',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0',
      )}
    >
      <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
      Chat with us
    </a>
  );
}
