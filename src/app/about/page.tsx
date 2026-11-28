import type { Metadata } from 'next';
import { Heart, Sprout, Landmark, Eye, Gem, Sparkles, Users, Leaf } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { CtaBand } from '@/components/sections/CtaBand';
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
  { icon: Heart, title: 'Empowerment', text: 'We put dignity, income and independence into the hands of rural women.' },
  { icon: Leaf, title: 'Sustainability', text: 'Natural clay and eco-friendly methods honour the earth we craft from.' },
  { icon: Gem, title: 'Craftsmanship', text: 'Every piece is finished by hand with uncompromising attention to detail.' },
  { icon: Sparkles, title: 'Authenticity', text: 'Genuine Indian tradition, never mass-produced imitation.' },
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
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden border border-ink/10">
              <SmartImage
                src="/images/products/p1/1.jpg"
                alt="A handcrafted Radhe Radhe Karwa on a festive Karwa Chauth thali"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="More than a craft — a community"
              subtitle="Radhe Radhe Self Help Group is a collective of skilled rural women who handcraft premium clay Karwas, festive décor and customised handicrafts."
            />
            <p className="mt-5 text-base leading-relaxed text-ink/70">
              Founded in the heart of Village Ugrah, Post Kailashpur, District
              Saharanpur, our group was created with one purpose — to give rural
              women a livelihood without leaving their homes and families
              behind. Today, our artisans transform humble clay into beautiful,
              meaningful creations that reach homes and businesses across India.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/70">
              Operated by {siteConfig.govt.manager} and supported under the{' '}
              {siteConfig.govt.scheme} mission, we blend timeless tradition with
              a modern commitment to quality, reliability and social impact.
            </p>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="section bg-white">
        <div className="container-px">
          <SectionHeading
            eyebrow="Our Journey"
            title="How we got here"
            
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {journey.map((item, i) => (
              <div
                key={item.year}
                className="relative border border-ink/10 bg-ivory p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center bg-sand font-display text-lg font-bold text-maroon">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg text-ink">
                  {item.year}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section container-px">
        <SectionHeading
          eyebrow="Our Values"
          title="What we stand for"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-ink/10 bg-white/40 p-6 text-center"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center bg-sand text-maroon">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg text-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision & Mission mini */}
      <section className="container-px pb-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-gold/20 bg-gold/5 p-8">
            <span className="flex h-12 w-12 items-center justify-center bg-sand text-maroon">
              <Eye className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-2xl text-ink">
              Our Vision
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink/70">
              To bring India&apos;s handmade heritage into every home while making
              rural women self-reliant, respected and financially independent.
            </p>
          </div>
          <div className="rounded-2xl border border-maroon/20 bg-maroon/5 p-8">
            <span className="flex h-12 w-12 items-center justify-center bg-sand text-maroon">
              <Landmark className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-2xl text-ink">
              Our Mission
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink/70">
              To transform traditional craftsmanship into sustainable
              livelihoods — one handcrafted piece, one empowered family at a
              time.
            </p>
          </div>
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
