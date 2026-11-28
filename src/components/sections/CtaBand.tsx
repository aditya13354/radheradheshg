import Image from 'next/image';
import { siteConfig } from '@/lib/site';
import { telLink, whatsappLink, waMessages } from '@/lib/whatsapp';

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
    <section className={compact ? 'container-px py-16' : 'section container-px'}>
      <div className="grid gap-10 border-t border-ink/15 pt-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="heading-lg max-w-3xl text-ink">{heading}</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/65">{subheading}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={whatsappLink(waMessages.pricing)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              Message on WhatsApp
            </a>
            <a href={telLink()} className="btn-outline">
              Call +91 {siteConfig.phones[0]}
            </a>
          </div>
        </div>
        <div className="hidden items-end justify-end lg:col-span-4 lg:flex">
          <figure className="text-right">
            <Image src="/images/qr-whatsapp.png" alt="QR code to chat with us on WhatsApp" width={132} height={132} className="ml-auto bg-white p-2" />
            <figcaption className="mt-3 text-xs text-ink/50">Scan to chat from your phone</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
