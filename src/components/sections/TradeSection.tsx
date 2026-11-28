import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { whatsappLink, waMessages } from '@/lib/whatsapp';

const buyers = [
  { t: 'Retailers & gift shops', d: 'Seasonal stock in mixed or single designs, packed shop-ready.', msg: waMessages.wholesale },
  { t: 'Weddings & events', d: 'Return-gift Karwas in your colours, with tags or names if you need them.', msg: waMessages.bulk },
  { t: 'Brands & corporates', d: 'Private label, custom motifs and branded packaging for festive campaigns.', msg: waMessages.customize },
];

const steps = [
  'Send us your design, quantity and date on WhatsApp.',
  'We share photos, samples if needed, and a quote.',
  'Our group produces, checks and dispatches your order.',
];

export function TradeSection() {
  return (
    <section className="bg-ink text-paper">
      <div className="section container-px">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow text-paper/50">Trade &amp; bulk</span>
            <h2 className="heading-lg mt-4">
              Ordering for a shop, a wedding <span className="italic text-paper/60">or a brand?</span>
            </h2>
            <ol className="mt-10 space-y-4">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-4 text-paper/75">
                  <span className="font-display text-paper/40">{i + 1}.</span>
                  {s}
                </li>
              ))}
            </ol>
            <Link href="/bulk-orders" className="mt-10 inline-flex items-center gap-2 border-b border-paper/40 pb-1 text-sm hover:border-paper">
              How bulk orders work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ul className="lg:col-span-6 lg:col-start-7">
            {buyers.map((b) => (
              <li key={b.t} className="border-t border-paper/15 last:border-b">
                <a
                  href={whatsappLink(b.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-6 py-8"
                >
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl">{b.t}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/60">{b.d}</p>
                  </div>
                  <span className="mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/25 transition-colors group-hover:border-maroon group-hover:bg-maroon">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
