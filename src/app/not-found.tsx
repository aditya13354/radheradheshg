import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { whatsappLink, waMessages } from '@/lib/whatsapp';

export default function NotFound() {
  return (
    <section className="container-px flex min-h-[100svh] flex-col justify-center pb-20 pt-[calc(var(--nav-h)+3rem)]">
      <p className="font-display text-[9rem] italic leading-none text-maroon sm:text-[13rem]">404</p>
      <h1 className="mt-6 font-display text-5xl leading-tight text-ink sm:text-6xl">
        This Page Wandered Off
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-ink/65 sm:text-[17px]">
        The page you&apos;re looking for doesn&apos;t exist — but our beautiful
        handcrafted collections do. Let&apos;s get you back.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <a
          href={whatsappLink(waMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}
