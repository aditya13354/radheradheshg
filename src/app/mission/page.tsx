import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CtaBand } from '@/components/sections/CtaBand';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Our Mission | Empowering Rural Women Through Handicrafts',
  description:
    'Every purchase from Radhe Radhe Self Help Group supports rural women of Saharanpur with sustainable livelihoods. Discover the human impact behind every handcrafted clay creation — women empowerment through traditional Indian craftsmanship.',
  keywords: ['Women Empowerment India', 'Rural Women Livelihoods', 'Sustainable Handicrafts', 'Self Help Group Mission', 'Artisan Women India'],
  alternates: { canonical: '/mission' },
  openGraph: {
    title: 'Our Mission | Radhe Radhe Self Help Group',
    description: 'Empowering rural women with sustainable livelihoods through traditional clay craftsmanship.',
    url: '/mission',
    type: 'website',
  },
};

const stories = [
  {
    title: 'A Roof Strengthened',
    text: 'Income from handcrafted Karwas helped an artisan repair her family home before the monsoon.',
  },
  {
    title: 'A Child Educated',
    text: 'Steady seasonal orders mean school fees are paid on time, and dreams stay alive.',
  },
  {
    title: 'A Skill Passed On',
    text: 'Experienced women now train newcomers, keeping a centuries-old craft thriving.',
  },
];

export default function MissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Mission"
        title={<>Every order <span className="italic text-maroon">supports a family.</span></>}
        subtitle="We exist to turn traditional craftsmanship into sustainable livelihoods for rural women — and to keep India's handmade heritage alive."
      />

      <section className="section container-px">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Why It Matters"
              title="Behind Every Clay Pot Is a Woman With a Dream"
            />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-ink/70 sm:text-[17px]">
              <p>
                In rural India, opportunity is often out of reach for women who
                carry the weight of their households. Our Self Help Group changes
                that. By crafting beautiful, in-demand handicrafts from home, our
                women earn with dignity — on their own terms.
              </p>
              <p>
                When you buy from us, you don&apos;t just receive a beautifully
                handcrafted product. You fund education, healthcare, confidence
                and independence. You help preserve a craft that has been passed
                down through generations.
              </p>
            </div>
            <p className="mt-10 border-l-2 border-maroon pl-5 font-display text-2xl leading-snug text-ink sm:text-[1.75rem]">
              100% of every order directly supports the livelihoods of our
              women artisans and their families.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <div className="media aspect-[4/5]">
              <SmartImage
                src="/images/team/workshop-painting.jpg"
                alt="Women of the group painting clay cups and packing diyas at the workshop"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-clay text-paper">
        <div className="container-px">
          <SectionHeading
            light
            split
            eyebrow="Real Stories, Real Impact"
            title="The Difference Your Order Makes"
            subtitle="These are the everyday victories made possible when tradition meets opportunity."
          />
          <div className="mt-16 grid gap-4 md:grid-cols-3 lg:mt-20">
            {stories.map(({ title, text }, i) => (
              <Reveal
                key={title}
                delay={i * 0.08}
                className="flex flex-col rounded-media border border-paper/10 bg-paper/[0.03] p-8 sm:p-10"
              >
                <span className="font-display text-xl italic text-marigold">0{i + 1}</span>
                <h3 className="mt-12 font-display text-3xl leading-tight sm:text-4xl">{title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-paper/65">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-20 sm:pt-28 lg:pt-36">
        <CtaBand
          heading="Empower a Family Today"
          subheading="Choose handcrafted. Choose meaningful. Choose to make a difference with every order you place."
        />
      </div>
    </>
  );
}
