import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { CtaBand } from '@/components/sections/CtaBand';
import { whatsappLink, waMessages, telLink } from '@/lib/whatsapp';
import { ArrowUpRight, Phone } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Bulk Orders, Wholesale & OEM | Clay Karwa Manufacturer India',
  description:
    'Wholesale, bulk and OEM manufacturing of handmade clay Karwas, terracotta products and handicrafts. Private label, custom design, safe packaging and pan-India delivery. Factory-direct pricing from Radhe Radhe Self Help Group, Saharanpur.',
  keywords: ['Wholesale Clay Karwa', 'Bulk Order Handicrafts', 'OEM Clay Products India', 'Private Label Handicrafts', 'Clay Karwa Manufacturer', 'Wholesale Handicrafts Supplier', 'Corporate Gifts Handicraft India'],
  alternates: { canonical: '/bulk-orders' },
  openGraph: {
    title: 'Bulk Orders & Wholesale | Radhe Radhe Self Help Group',
    description: 'Wholesale, bulk & OEM manufacturing of clay Karwas and handicrafts. Factory-direct pricing, pan-India delivery.',
    url: '/bulk-orders',
    type: 'website',
  },
};

const services = [
  { title: 'OEM Manufacturing', text: 'End-to-end production built to your specifications and volumes.' },
  { title: 'Private Label', text: 'Your brand identity on every handcrafted product.' },
  { title: 'Custom Design', text: 'Bespoke motifs, colours, shapes and finishes.' },
  { title: 'Safe Packaging', text: 'Multi-layer protective packaging for damage-free transit.' },
  { title: 'Pan-India Delivery', text: 'Reliable, on-time delivery across the country.' },
  { title: 'Factory-Direct Pricing', text: 'Competitive wholesale rates, straight from the artisans.' },
];

const audiences = [
  { label: 'Retail Stores & Gift Shops' },
  { label: 'Corporates & Offices' },
  { label: 'Wedding & Event Planners' },
  { label: 'Export & International Buyers' },
];

const steps = [
  { title: 'Share Your Requirement', text: 'Tell us quantity, design and timeline on WhatsApp.' },
  { title: 'Get a Custom Quote', text: 'Receive factory-direct pricing and samples.' },
  { title: 'Approve & Produce', text: 'We handcraft your order with quality checks throughout.' },
  { title: 'Safe Delivery', text: 'Securely packed and delivered on schedule, pan-India.' },
];

export default function BulkOrdersPage() {
  return (
    <>
      <PageHero
        eyebrow="Wholesale &middot; Bulk &middot; OEM"
        title={<>Bulk, wholesale and <span className="italic text-maroon">private label.</span></>}
        subtitle="From small wholesale lots to large OEM production runs, we deliver premium handcrafted quality, on time — with a powerful social-impact story behind every piece."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappLink(waMessages.bulk)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Place Bulk Order
          </a>
          <a
            href={whatsappLink(waMessages.wholesale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Get Wholesale Pricing
          </a>
        </div>
      </PageHero>

      {/* Services */}
      <section className="section container-px">
        <SectionHeading
          split
          eyebrow="What We Offer"
          title="What we can make for you"
          subtitle="Everything you need to source handcrafted clay products at scale, reliably."
        />
        <Reveal>
          <div className="hairline-grid mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {services.map(({ title, text }, i) => (
              <div key={title} className="py-8 sm:p-8 lg:p-10">
                <span className="font-display text-xl italic text-maroon/70">0{i + 1}</span>
                <h3 className="mt-10 font-display text-3xl text-ink">{title}</h3>
                <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink/60">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Audiences */}
      <section className="section bg-clay text-paper">
        <div className="container-px grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHeading light eyebrow="Who We Supply" title="Who we supply" />
          </div>
          <ul className="lg:col-span-7 lg:col-start-6">
            {audiences.map(({ label }, i) => (
              <Reveal
                as="li"
                key={label}
                delay={i * 0.06}
                className="flex items-baseline gap-6 border-t border-paper/15 py-6 last:border-b sm:py-8"
              >
                <span className="text-xs tabular-nums text-paper/40">0{i + 1}</span>
                <span className="font-display text-3xl leading-tight sm:text-5xl">{label}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="section container-px">
        <SectionHeading eyebrow="How It Works" title="From enquiry to dispatch" />
        <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.08} className="relative border-t border-ink/20 pt-8">
              <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-maroon" aria-hidden />
              <span className="text-xs tabular-nums text-ink/45">0{i + 1}</span>
              <h3 className="mt-3 font-display text-3xl leading-tight text-ink">{step.title}</h3>
              <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink/65">{step.text}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-16 flex flex-wrap gap-3">
          <a
            href={whatsappLink(waMessages.bulk)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Start Your Bulk Order
            <ArrowUpRight className="arrow h-4 w-4" />
          </a>
          <a href={telLink()} className="btn-outline">
            <Phone className="h-4 w-4" />
            Talk to Our Team
          </a>
        </div>
      </section>

      <CtaBand
        heading="Become a Dealer or Retail Partner"
        subheading="Join a growing network of partners sourcing premium, purpose-driven handicrafts. Call us to get started."
      />
    </>
  );
}
