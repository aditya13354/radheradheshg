import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { footerLinks } from '@/lib/nav';
import { mailLink, whatsappLink, waMessages } from '@/lib/whatsapp';

export function Footer() {
  const { address } = siteConfig;

  return (
    <footer className="bg-ink text-paper">
      <div className="container-px pb-10 pt-20 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-hindi text-sm text-gold-300">{siteConfig.nameHindi}</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl">
              Made by hand,
              <br />
              <span className="italic text-paper/60">sent with care.</span>
            </h2>
            <a
              href={whatsappLink(waMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 border-b border-paper/40 pb-1 text-lg transition-colors hover:border-paper"
            >
              Start a conversation on WhatsApp
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-paper/40">Visit</h3>
              <address className="mt-4 text-sm not-italic leading-relaxed text-paper/75">
                {address.line1}
                <br />
                {address.line2}
                <br />
                {address.district}
                <br />
                {address.state} {address.pincode}
              </address>
            </div>
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-paper/40">Talk</h3>
              <ul className="mt-4 space-y-2 text-sm text-paper/75">
                {siteConfig.phones.map((phone) => (
                  <li key={phone}>
                    <a href={`tel:+91${phone}`} className="hover:text-paper">+91 {phone}</a>
                  </li>
                ))}
                <li>
                  <a href={mailLink()} className="break-all hover:text-paper">{siteConfig.email}</a>
                </li>
                <li className="pt-2">
                  <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-paper">Instagram</a>
                  {' · '}
                  <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-paper">Facebook</a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-paper/40">Explore</h3>
              <ul className="mt-4 space-y-2 text-sm text-paper/75">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-paper">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-20 select-none whitespace-nowrap font-display text-[19vw] leading-[0.8] tracking-tightest text-paper/[0.06] lg:text-[15.5vw]"
        >
          Radhe Radhe
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}</p>
          <p>Registered under {siteConfig.govt.scheme} &middot; {siteConfig.govt.code}</p>
        </div>
      </div>
    </footer>
  );
}
