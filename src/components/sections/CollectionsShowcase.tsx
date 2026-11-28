import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { collections } from '@/data/products';
import { SmartImage } from '@/components/ui/SmartImage';
import { Reveal } from '@/components/ui/Reveal';

export function CollectionsShowcase() {
  return (
    <section className="section container-px">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <Reveal>
          <span className="eyebrow">The collection</span>
          <h2 className="heading-lg mt-5 max-w-3xl text-ink">
            Six families of Karwa, <span className="italic text-maroon">one pair of hands each.</span>
          </h2>
        </Reveal>
        <Link href="/products" className="link-underline shrink-0 md:mb-3">
          See all 16 designs
          <ArrowRight className="arrow h-4 w-4" />
        </Link>
      </div>

      <ul className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 sm:gap-y-14 lg:mt-20 lg:grid-cols-3">
        {collections.map((c, i) => (
          <Reveal as="li" key={c.slug} delay={(i % 3) * 0.08}>
            <Link href="/products" className="group block">
              <div className="media aspect-[4/5]">
                <SmartImage
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 font-hindi text-[13px] text-ink backdrop-blur">
                  {c.nameHindi}
                </span>
                <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-5 flex gap-4">
                <span className="pt-1.5 text-xs tabular-nums text-ink/40">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-[1.75rem] leading-tight text-ink transition-colors duration-300 group-hover:text-maroon">
                    {c.name}
                  </h3>
                  <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink/60">{c.description}</p>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
