import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SmartImage } from '@/components/ui/SmartImage';
import { Reveal } from '@/components/ui/Reveal';
import { siteConfig } from '@/lib/site';

export function AboutPreview() {
  return (
    <section className="section container-px">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <div className="grid grid-cols-5 gap-3 sm:gap-5">
            <Reveal className="media col-span-3 aspect-[4/5]">
              <SmartImage
                src="/images/team/workshop-painting.jpg"
                alt="Women of the group painting clay cups and packing diyas on the workshop floor"
                fill
                sizes="(max-width: 1024px) 60vw, 35vw"
                className="object-cover"
              />
            </Reveal>
            <div className="col-span-2 flex flex-col gap-4 pt-16 sm:pt-28">
              <Reveal delay={0.1} className="media aspect-square">
                <SmartImage
                  src="/images/team/group-outside.jpg"
                  alt="Members of the group holding their Karwas outside the centre in Village Ugrah"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </Reveal>
              <p className="border-l border-maroon/40 pl-3 text-xs leading-relaxed text-ink/65 sm:text-[13px]">
                The women of Radhe Radhe outside our centre in Village Ugrah, and at work on the festive batch.
              </p>
            </div>
          </div>
        </div>

        <Reveal className="flex flex-col justify-center lg:col-span-4 lg:col-start-9">
          <span className="eyebrow">Who makes them</span>
          <h2 className="heading-lg mt-5 text-ink">
            Every Karwa carries <span className="italic text-maroon">a name and a family.</span>
          </h2>
          <p className="mt-8 text-base leading-relaxed text-ink/70 sm:text-[17px]">
            We are a women-led self help group from Village Ugrah, Post Kailashpur, run by{' '}
            {siteConfig.govt.manager} and supported under {siteConfig.govt.scheme}. We started so
            women here could earn a steady income without leaving home.
          </p>
          <Link href="/about" className="link-underline mt-10 self-start">
            Read our story
            <ArrowRight className="arrow h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
