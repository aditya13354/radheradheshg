import Image from 'next/image';
import { ArrowUpRight, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { telLink, whatsappLink, waMessages } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

interface CtaBandProps {
  heading?: string;
  subheading?: string;
  compact?: boolean;
}

export function CtaBand({
  heading = 'Tell us what you need. We usually reply within the day.',
  subheading = 'Prices depend on design and quantity, so we quote every order personally — for a single Karwa or five thousand.',
  compact = false,
}: CtaBandProps) {
  return (
    <section className={cn('container-px', compact ? 'pb-16 sm:pb-24' : 'pb-20 sm:pb-28 lg:pb-36')}>
      <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-maroon text-paper">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-paper/10 sm:h-[28rem] sm:w-[28rem]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full border border-paper/10 sm:h-72 sm:w-72"
        />
        <div className={cn('relative grid gap-10 lg:grid-cols-12 lg:items-end', compact ? 'p-8 sm:p-12' : 'p-8 sm:p-14 lg:p-20')}>
          <div className="lg:col-span-8">
            <h2 className={cn('max-w-3xl font-display leading-[1] tracking-[-0.015em]', compact ? 'text-4xl sm:text-5xl' : 'text-[2.6rem] sm:text-6xl lg:text-[4.25rem]')}>
              {heading}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/90 sm:text-[17px]">{subheading}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappLink(waMessages.pricing)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-paper text-ink hover:bg-white focus-visible:ring-offset-maroon"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#1DA851]" />
                Message on WhatsApp
                <ArrowUpRight className="arrow h-4 w-4" />
              </a>
              <a href={telLink()} className="btn-ghost-light focus-visible:ring-offset-maroon">
                <Phone className="h-4 w-4" />
                Call +91 {siteConfig.phones[0]}
              </a>
            </div>
          </div>
          <div className="hidden justify-end lg:col-span-4 lg:flex">
            <figure className="rounded-2xl bg-paper p-3 text-center text-ink">
              <Image src="/images/qr-whatsapp.png" alt="QR code to chat with us on WhatsApp" width={136} height={136} className="rounded-lg" />
              <figcaption className="mt-2 max-w-[136px] text-[11px] leading-snug text-ink/65">Scan to chat from your phone</figcaption>
            </figure>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
