import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { siteConfig } from '@/lib/site';

export function AboutPreview() {
  return (
    <section className="section container-px">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <div className="grid grid-cols-5 gap-3 sm:gap-4">
            <div className="relative col-span-3 aspect-[4/5] overflow-hidden bg-sand">
              <SmartImage
                src="/images/events/event-2.jpg"
                alt="Women artisans of the group presenting their Karwas at a government NRLM exhibition"
                fill
                sizes="(max-width: 1024px) 60vw, 35vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-2 flex flex-col gap-3 pt-16 sm:gap-4 sm:pt-24">
              <div className="relative aspect-square overflow-hidden bg-sand">
                <SmartImage
                  src="/images/events/event-4.jpg"
                  alt="Visitors admiring the Karwa collection at the exhibition stall"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
              <p className="text-xs leading-relaxed text-ink/50">
                At the district NRLM exhibition, where our Karwas were presented to visiting officials.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-4 lg:col-start-9">
          <span className="eyebrow">Who makes them</span>
          <h2 className="heading-lg mt-4 text-ink">
            Every Karwa carries <span className="italic">a name and a family.</span>
          </h2>
          <p className="mt-8 text-base leading-relaxed text-ink/70">
            We are a women-led self help group from Village Ugrah, Post Kailashpur, run by{' '}
            {siteConfig.govt.manager} and supported under {siteConfig.govt.scheme}. We started so
            women here could earn a steady income without leaving home.
          </p>
          <Link href="/about" className="link-underline mt-8 self-start">
            Read our story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
