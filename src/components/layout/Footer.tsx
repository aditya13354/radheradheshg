import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { footerLinks } from '@/lib/nav';
import { mailLink, whatsappLink, waMessages } from '@/lib/whatsapp';

const colHeading = 'text-xs font-medium uppercase tracking-[0.16em] text-paper/60';
const linkCls = 'inline-block py-2.5 transition-colors duration-200 hover:text-paper sm:py-1';

export function Footer() {
  const { address } = siteConfig;

  return (
    <footer className="relative overflow-hidden bg-clay-dark text-paper">
      <div className="container-px pb-[max(2rem,env(safe-area-inset-bottom))] pt-16 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-hindi text-[15px] text-marigold">{siteConfig.nameHindi}</p>
            <h2 className="mt-5 font-display text-5xl leading-[0.98] tracking-[-0.015em] sm:text-7xl">
              Made by hand,
              <br />
              <span className="italic text-paper/60">sent with care.</span>
            </h2>
            <a
              href={whatsappLink(waMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-3 rounded-full border border-paper/20 py-2 pl-5 pr-2 text-[15px] transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              Start a conversation on WhatsApp
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-maroon text-paper">
                <ArrowUpRight className="arrow h-4 w-4" />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[1fr_1.35fr_0.9fr] lg:col-span-7">
            <div>
              <h3 className={colHeading}>Visit</h3>
              <address className="mt-5 text-[15px] not-italic leading-relaxed text-paper/75">
                {address.line1}
                <br />
                {address.line2}
                <br />
                {address.district}
                <br />
                {address.state} {address.pincode}
              </address>
            </div>
            <div className="order-last col-span-2 sm:order-none sm:col-span-1">
              <h3 className={colHeading}>Talk</h3>
              <ul className="mt-3 text-[15px] text-paper/75 sm:mt-5 sm:space-y-2.5">
                {siteConfig.phones.map((phone) => (
                  <li key={phone}>
                    <a href={`tel:+91${phone}`} className={linkCls}>+91 {phone}</a>
                  </li>
                ))}
                <li>
                  <a href={mailLink()} className={`[overflow-wrap:anywhere] ${linkCls}`}>{siteConfig.email}</a>
                </li>
                <li className="sm:pt-2">
                  <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className={linkCls}>Instagram</a>
                  <span className="px-2 text-paper/60">·</span>
                  <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className={linkCls}>Facebook</a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className={colHeading}>Explore</h3>
              <ul className="mt-3 text-[15px] text-paper/75 sm:mt-5 sm:space-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkCls}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-24 select-none whitespace-nowrap text-center font-display text-[21vw] leading-[0.78] tracking-[-0.03em] text-paper/[0.07] lg:text-[17.5vw]"
        >
          Radhe <span className="italic">Radhe</span>
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}</p>
          <p>Registered under {siteConfig.govt.scheme} &middot; {siteConfig.govt.code}</p>
        </div>
      </div>
    </footer>
  );
}
