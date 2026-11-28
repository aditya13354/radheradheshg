import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { whatsappLink, waMessages } from '@/lib/whatsapp';
import { Reveal } from '@/components/ui/Reveal';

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
    <section className="bg-clay text-paper">
      <div className="section container-px">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow text-paper/60">Trade &amp; bulk</span>
            <h2 className="heading-lg mt-5">
              Ordering for a shop, a wedding <span className="italic text-marigold">or a brand?</span>
            </h2>
            <ol className="mt-12 space-y-5">
              {steps.map((s, i) => (
                <li key={s} className="flex items-start gap-4 text-[15px] leading-relaxed text-paper/75 sm:text-base">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-paper/20 text-xs tabular-nums text-paper/60">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <Link href="/bulk-orders" className="link-underline mt-12 text-paper">
              How bulk orders work
              <ArrowRight className="arrow h-4 w-4" />
            </Link>
          </Reveal>

          <ul className="flex flex-col gap-3 lg:col-span-6 lg:col-start-7">
            {buyers.map((b, i) => (
              <Reveal as="li" key={b.t} delay={i * 0.08}>
                <a
                  href={whatsappLink(b.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-6 rounded-media border border-paper/10 bg-paper/[0.03] p-6 transition-colors duration-300 hover:border-paper/25 hover:bg-paper/[0.07] sm:p-8"
                >
                  <div>
                    <span className="text-xs tabular-nums text-paper/60">0{i + 1}</span>
                    <h3 className="mt-3 font-display text-3xl leading-tight sm:text-[2.5rem]">{b.t}</h3>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-paper/60">{b.d}</p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-paper/20 transition-colors duration-300 group-hover:border-maroon group-hover:bg-maroon">
                    <ArrowUpRight className="arrow h-5 w-5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
