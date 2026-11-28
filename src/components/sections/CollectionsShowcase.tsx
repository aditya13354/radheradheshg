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
        <Link href="/products" className="link-underline shrink-0 self-start md:mb-3 md:self-auto">
          See all 16 designs
          <ArrowRight className="arrow h-4 w-4" />
        </Link>
      </div>

      <Reveal>
      <ul
        aria-label="Karwa collections"
        className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-14 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-x-5 sm:gap-y-14 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-20 lg:grid-cols-3"
      >
        {collections.map((c, i) => (
          <li key={c.slug} className="w-[82%] shrink-0 snap-start sm:w-auto">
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
                <span className="pt-1.5 text-xs tabular-nums text-ink/65">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-[1.75rem] leading-tight text-ink transition-colors duration-300 group-hover:text-maroon">
                    {c.name}
                  </h3>
                  <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink/65">{c.description}</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      </Reveal>
    </section>
  );
}
