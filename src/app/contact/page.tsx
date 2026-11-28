import type { Metadata } from 'next';
import { Phone, Mail, ArrowUpRight, MapPin } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { siteConfig } from '@/lib/site';
import {
  whatsappLink,
  telLink,
  mailLink,
  waMessages,
} from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Contact Us | WhatsApp, Call or Visit — Saharanpur, UP',
  description:
    'Contact Radhe Radhe Self Help Group for handmade clay Karwas, wholesale, bulk and custom orders. WhatsApp +91 9719266605, call or email us. Based in Village Ugrah, Saharanpur, Uttar Pradesh 247001.',
  keywords: ['Contact Radhe Radhe', 'Handicraft Shop Saharanpur', 'Clay Karwa Order WhatsApp', 'Wholesale Handicrafts Contact'],
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Us | Radhe Radhe Self Help Group',
    description: 'WhatsApp, call or email us for clay Karwas, wholesale pricing and custom orders. Based in Saharanpur, UP.',
    url: '/contact',
    type: 'website',
  },
};

const quickActions = [
  { label: 'Request Catalogue', message: waMessages.catalogue },
  { label: 'Get Wholesale Pricing', message: waMessages.wholesale },
  { label: 'Talk to Our Team', message: waMessages.team },
  { label: 'Place Bulk Order', message: waMessages.bulk },
  { label: 'Customize Product', message: waMessages.customize },
  { label: 'Get Festival Collection', message: waMessages.festival },
];

export default function ContactPage() {
  const { address, phones, email } = siteConfig;
  const label = 'text-xs font-medium uppercase tracking-[0.16em] text-ink/65';
  const value = 'font-display text-2xl leading-snug text-ink sm:text-[1.75rem]';

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={<>Write to us, <span className="italic text-maroon">or just call.</span></>}
        subtitle="Have a question, a bulk requirement or a custom idea? We usually reply the same day."
      />

      <section className="section container-px">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Contact info */}
          <Reveal className="order-2 lg:order-none lg:col-span-6">
            <h2 className="font-display text-4xl text-ink sm:text-5xl">{siteConfig.name}</h2>
            <p className="mt-2 font-hindi text-base text-maroon">{siteConfig.nameHindi}</p>

            <dl className="mt-12 border-t border-ink/15">
              <div className="grid gap-2 border-b border-ink/15 py-7 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className={label}>Address</dt>
                <dd className={value}>
                  {address.line1}, {address.line2}
                  <br />
                  {address.district}, {address.state}
                  <br />
                  {address.country} &ndash; {address.pincode}
                </dd>
              </div>
              <div className="grid gap-2 border-b border-ink/15 py-7 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className={label}>Phone</dt>
                <dd className="flex flex-col">
                  {phones.map((phone) => (
                    <a key={phone} href={`tel:+91${phone}`} className={`${value} self-start py-1 transition-colors hover:text-maroon`}>
                      +91 {phone}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="grid gap-2 border-b border-ink/15 py-7 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className={label}>Email</dt>
                <dd>
                  <a href={mailLink()} className={`${value} inline-block break-all py-1 transition-colors hover:text-maroon`}>
                    {email}
                  </a>
                </dd>
              </div>
              <div className="grid gap-2 border-b border-ink/15 py-7 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className={label}>Working Hours</dt>
                <dd className={value}>Mon &ndash; Sat: 9:00 AM &ndash; 7:00 PM</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="chip h-11 px-4 transition-colors hover:border-ink hover:text-ink">
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="chip h-11 px-4 transition-colors hover:border-ink hover:text-ink">
                Facebook
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-10 rounded-2xl bg-sand p-6">
              <p className={label}>Government Supported</p>
              <p className="mt-2 text-[15px] text-ink/75">
                {siteConfig.govt.scheme} &middot; {siteConfig.govt.code}
              </p>
            </div>
          </Reveal>

          {/* WhatsApp CTA + quick actions */}
          <Reveal delay={0.1} className="order-1 lg:order-none lg:col-span-5 lg:col-start-8">
            <div className="rounded-[1.75rem] bg-clay p-6 text-paper sm:p-10 lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]">
                <WhatsAppIcon className="h-7 w-7 text-white" />
              </span>
              <h3 className="mt-8 font-display text-4xl leading-tight sm:text-5xl">Chat With Us Instantly</h3>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-paper/70">
                WhatsApp is the fastest way to reach us. Tap below to get pricing,
                catalogues and answers in minutes.
              </p>
              <a
                href={whatsappLink(waMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-8 w-full bg-paper text-ink hover:bg-white focus-visible:ring-offset-clay"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#1DA851]" />
                Chat on WhatsApp
              </a>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <a href={telLink()} className="btn-ghost-light whitespace-nowrap !px-4 focus-visible:ring-offset-clay">
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
                <a href={mailLink()} className="btn-ghost-light whitespace-nowrap !px-4 focus-visible:ring-offset-clay">
                  <Mail className="h-4 w-4" />
                  Email Us
                </a>
              </div>

              <div className="mt-10 border-t border-paper/15 pt-8">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-paper/60">Quick Enquiries</p>
                <ul className="mt-3">
                  {quickActions.map((action) => (
                    <li key={action.label} className="border-b border-paper/10 last:border-b-0">
                      <a
                        href={whatsappLink(action.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 py-3.5 text-[15px] text-paper/80 transition-colors hover:text-paper"
                      >
                        {action.label}
                        <ArrowUpRight className="arrow h-4 w-4 text-paper/60 group-hover:text-marigold" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal className="mt-16 sm:mt-20">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Kailashpur, Saharanpur, Uttar Pradesh 247001')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline mb-5"
          >
            <MapPin className="h-4 w-4" />
            Open in Google Maps
          </a>
        <div className="media aspect-[4/3] sm:aspect-[21/9]">
          <iframe
            title="Radhe Radhe Self Help Group location"
            src="https://www.google.com/maps?q=Kailashpur,+Saharanpur,+Uttar+Pradesh+247001&output=embed"
            className="absolute inset-0 h-full w-full border-0 [filter:sepia(0.15)_saturate(0.85)]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        </Reveal>
      </section>
    </>
  );
}
