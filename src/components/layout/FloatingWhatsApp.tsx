'use client';

import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { telLink, whatsappLink, waMessages } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { cn } from '@/lib/utils';

export function FloatingWhatsApp() {
  const scrolled = useScrollPosition(560);
  const [footerInView, setFooterInView] = useState(false);

  // The footer carries its own contact CTAs, so step aside when it is on screen.
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const visible = scrolled && !footerInView;
  const hidden = 'pointer-events-none translate-y-full opacity-0';

  return (
    <>
      {/* Phones: thumb-reachable action bar with the two ways customers order */}
      <div
        aria-hidden={!visible}
        className={cn(
          'pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper/95 px-4 pt-3 backdrop-blur-xl transition-all duration-500 ease-out sm:hidden',
          visible ? 'translate-y-0 opacity-100' : hidden,
        )}
      >
        <div className="grid grid-cols-[auto_1fr] gap-2.5">
          <a href={telLink()} tabIndex={visible ? 0 : -1} className="btn-outline !min-h-[3.25rem] !px-5">
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href={whatsappLink(waMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={visible ? 0 : -1}
            className="btn-primary !min-h-[3.25rem]"
          >
            <WhatsAppIcon className="h-[1.15rem] w-[1.15rem] text-[#25D366]" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Larger screens: compact floating pill */}
      <a
        href={whatsappLink(waMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className={cn(
          'fixed bottom-8 right-8 z-40 hidden h-14 items-center gap-2.5 rounded-full bg-clay-dark pl-4 pr-5 text-[15px] font-medium text-paper shadow-premium ring-1 ring-paper/20 transition-all duration-500 ease-out hover:bg-maroon sm:flex',
          visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0',
        )}
      >
        <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
        Chat with us
      </a>
    </>
  );
}
