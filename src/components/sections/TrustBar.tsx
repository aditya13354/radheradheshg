import { siteConfig } from '@/lib/site';

const facts = [
  { k: '16', v: 'signature designs, each painted by hand' },
  { k: '100%', v: 'natural clay, sun-dried and kiln-finished' },
  { k: 'NRLM', v: `registered women's collective under ${siteConfig.govt.scheme}` },
  { k: 'Pan-India', v: 'dispatch in multi-layer protective packing' },
];

export function TrustBar() {
  return (
    <section className="container-px pt-20 sm:pt-28">
      <dl className="grid grid-cols-2 border-t border-ink/15 lg:grid-cols-4">
        {facts.map((f, i) => (
          <div
            key={f.k}
            className={`border-b border-ink/15 py-6 pr-4 lg:border-b-0 lg:py-8 ${i % 2 ? 'pl-4 sm:pl-6' : ''} ${i > 0 ? 'lg:border-l lg:pl-6' : ''}`}
          >
            <dt className="font-display text-3xl text-ink sm:text-4xl">{f.k}</dt>
            <dd className="mt-2 max-w-[14rem] text-sm leading-snug text-ink/60">{f.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
