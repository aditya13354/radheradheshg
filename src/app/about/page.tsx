import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { TeamSection } from '@/components/sections/TeamSection';
import { CtaBand } from '@/components/sections/CtaBand';
import { Reveal } from '@/components/ui/Reveal';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Us | Women-Led Handicraft Collective, Saharanpur',
  description:
    'Radhe Radhe Self Help Group is a women-led handicraft collective from Village Ugrah, Saharanpur, Uttar Pradesh. We empower rural women through handmade clay creations, supported under UPSRLM / NRLM government scheme. Know our story, values and journey.',
  keywords: ['Women Self Help Group Saharanpur', 'UPSRLM Self Help Group', 'NRLM Handicraft Group', 'Rural Women Artisans UP', 'Women Empowerment Handicrafts India'],
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Us | Radhe Radhe Self Help Group',
    description: 'A women-led handicraft collective from Saharanpur empowering rural women through handmade clay creations.',
    url: '/about',
    type: 'website',
  },
};

const values = [
  { title: 'Empowerment', text: 'We put dignity, income and independence into the hands of rural women.' },
  { title: 'Sustainability', text: 'Natural clay and eco-friendly methods honour the earth we craft from.' },
  { title: 'Craftsmanship', text: 'Every piece is finished by hand with uncompromising attention to detail.' },
  { title: 'Authenticity', text: 'Genuine Indian tradition, never mass-produced imitation.' },
];

const journey = [
  { year: 'The Beginning', text: 'A handful of women in Village Ugrah began shaping festive Karwas to support their families.' },
  { year: 'Growing Together', text: 'More women joined, learning painting, decoration and finishing techniques from one another.' },
  { year: 'Government Support', text: 'Recognised and supported under the UPSRLM / NRLM mission, formalising our collective.' },
  { year: 'Today', text: 'A thriving Self Help Group serving retailers, wholesalers and businesses across India.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={<>A craft passed <span className="italic text-maroon">woman to woman.</span></>}
        subtitle="We are a women-led Self Help Group from Village Ugrah, Saharanpur, turning traditional clay craftsmanship into sustainable livelihoods."
      />

      {/* Who we are */}
      <section className="section container-px">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <div className="media aspect-[4/5]">
              <SmartImage
                src="/images/team/leadership.jpg"
                alt="Group leadership holding Karwas at the entrance of the Radhe Radhe centre in Village Ugrah"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.1}>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="More than a craft — a community"
              subtitle="Radhe Radhe Self Help Group is a collective of skilled rural women who handcraft premium clay Karwas, festive décor and customised handicrafts."
            />
            <div className="mt-8 space-y-5 border-t border-ink/15 pt-8 text-base leading-relaxed text-ink/70">
              <p>
                Founded in the heart of Village Ugrah, Post Kailashpur, District
                Saharanpur, our group was created with one purpose — to give rural
                women a livelihood without leaving their homes and families
                behind. Today, our artisans transform humble clay into beautiful,
                meaningful creations that reach homes and businesses across India.
              </p>
              <p>
                Operated by {siteConfig.govt.manager} and supported under the{' '}
                {siteConfig.govt.scheme} mission, we blend timeless tradition with
                a modern commitment to quality, reliability and social impact.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <TeamSection />

      {/* Journey */}
      <section className="section bg-sand/70">
        <div className="container-px">
          <SectionHeading eyebrow="Our Journey" title="How we got here" />
          <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
            {journey.map((item, i) => (
              <Reveal as="li" key={item.year} delay={i * 0.08} className="relative border-t border-ink/20 pt-8">
                <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-maroon" aria-hidden />
                <span className="text-xs tabular-nums text-ink/65">0{i + 1}</span>
                <h3 className="mt-3 font-display text-3xl leading-tight text-ink">{item.year}</h3>
                <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink/65">{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="section container-px">
        <SectionHeading eyebrow="Our Values" title="What we stand for" />
        <Reveal>
          <div className="hairline-grid mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {values.map(({ title, text }, i) => (
              <div key={title} className="py-8 sm:p-8">
                <span className="font-display text-xl italic text-maroon">0{i + 1}</span>
                <h3 className="mt-8 font-display text-3xl text-ink">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Vision & Mission */}
      <section className="container-px">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal className="flex flex-col rounded-[1.75rem] bg-sand p-8 sm:p-12">
            <h3 className="eyebrow">Our Vision</h3>
            <p className="mt-10 font-display text-3xl leading-[1.15] text-ink sm:text-4xl">
              To bring India&apos;s handmade heritage into every home while making
              rural women self-reliant, respected and financially independent.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col rounded-[1.75rem] bg-clay p-8 text-paper sm:p-12">
            <h3 className="eyebrow text-paper/60">Our Mission</h3>
            <p className="mt-10 font-display text-3xl leading-[1.15] sm:text-4xl">
              To transform traditional craftsmanship into sustainable
              livelihoods — <span className="italic text-marigold">one handcrafted piece, one empowered family at a
              time.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <ProcessTimeline />
      <CtaBand
        heading="Be Part of Our Story"
        subheading="Every order you place writes the next chapter for a rural woman and her family. Let's create something beautiful together."
      />
    </>
  );
}
