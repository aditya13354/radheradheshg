'use client';

import { whatsappLink, waMessages } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { cn } from '@/lib/utils';

export function FloatingWhatsApp() {
  const visible = useScrollPosition(600);
  return (
    <a
      href={whatsappLink(waMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={cn(
        'fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-ink py-3 pl-3.5 pr-5 text-sm font-medium text-paper shadow-premium transition-all duration-300 hover:bg-maroon sm:bottom-8 sm:right-8',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
      Chat with us
    </a>
  );
}
