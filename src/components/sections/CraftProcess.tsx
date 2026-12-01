import { SmartImage } from '@/components/ui/SmartImage';
import { Reveal } from '@/components/ui/Reveal';

const steps = [
  { t: 'Mitti', d: 'Local clay is cleaned, soaked and kneaded by hand until it is smooth and free of air.' },
  { t: 'Shaping', d: 'Each Karwa body, spout and lid is formed individually, then left to sun-dry slowly so it does not crack.' },
  { t: 'Painting', d: 'Base colours go on first, then motifs — swastik, mandala, bel-buti, morpankh — painted freehand.' },
  { t: 'Shringar', d: 'Golden lace, coin sequins, mirror-work and latkans are stitched and set on by hand.' },
  { t: 'Packing', d: 'Every piece is checked, wrapped and packed in layers before it leaves the village.' },
];

export function CraftProcess() {
  return (
    <section className="bg-sand/70">
      <div className="section container-px grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)]">
            <Reveal>
              <span className="eyebrow">How a Karwa is made</span>
              <h2 className="heading-lg mt-5 text-ink">
                From village clay <span className="italic text-maroon">to the festive thali.</span>
              </h2>
            </Reveal>
            <div className="media mt-12 hidden aspect-[4/5] lg:block">
              <SmartImage
                src="/images/products/p13/4.jpg"
                alt="Hand-painted wheat-leaf Karwa with golden sequin lace and a lit diya on a brass thali"
                fill
                sizes="40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <ol className="relative lg:col-span-6 lg:col-start-7 lg:pt-28">
          {steps.map((s, i) => (
            <Reveal
              as="li"
              key={s.t}
              className="group grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-t border-ink/15 py-9 last:border-b sm:grid-cols-[5rem_minmax(0,1fr)] sm:py-12"
            >
              <span className="font-display text-2xl italic leading-none text-maroon sm:text-3xl">0{i + 1}</span>
              <div>
                <h3 className="font-display text-[2.25rem] leading-none text-ink sm:text-5xl">{s.t}</h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-ink/65">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
