import { siteConfig } from '@/lib/site';
import { Reveal } from '@/components/ui/Reveal';

const facts = [
  { k: '21', v: 'Karwa and diya designs, each finished by hand' },
  { k: '100%', v: 'natural clay, sun-dried and kiln-finished' },
  { k: 'NRLM', v: `registered women's collective under ${siteConfig.govt.scheme}` },
  { k: 'Pan-India', v: 'dispatch in multi-layer protective packing' },
];

export function TrustBar() {
  return (
    <section className="border-y border-ink/10 bg-sand/60">
      <dl className="container-px grid grid-cols-2 lg:grid-cols-4">
        {facts.map((f, i) => (
          <Reveal
            key={f.k}
            delay={i * 0.06}
            className={`py-8 sm:py-10 ${i % 2 ? 'border-l border-ink/10 pl-5 sm:pl-8' : 'pr-5'} ${i < 2 ? 'border-b border-ink/10 lg:border-b-0' : ''} ${i === 2 ? 'lg:border-l lg:border-ink/10 lg:pl-8' : ''}`}
          >
            <dt className="font-display text-4xl leading-none text-ink sm:text-5xl">{f.k}</dt>
            <dd className="mt-3 max-w-[15rem] text-sm leading-snug text-ink/65">{f.v}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
