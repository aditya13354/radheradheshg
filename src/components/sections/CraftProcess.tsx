import { SmartImage } from '@/components/ui/SmartImage';

const steps = [
  { t: 'Mitti', d: 'Local clay is cleaned, soaked and kneaded by hand until it is smooth and free of air.' },
  { t: 'Shaping', d: 'Each Karwa body, spout and lid is formed individually, then left to sun-dry slowly so it does not crack.' },
  { t: 'Painting', d: 'Base colours go on first, then motifs — swastik, mandala, bel-buti, morpankh — painted freehand.' },
  { t: 'Shringar', d: 'Golden lace, coin sequins, mirror-work and latkans are stitched and set on by hand.' },
  { t: 'Packing', d: 'Every piece is checked, wrapped and packed in layers before it leaves the village.' },
];

export function CraftProcess() {
  return (
    <section className="bg-sand/60">
      <div className="section container-px grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">How a Karwa is made</span>
            <h2 className="heading-lg mt-4 text-ink">
              From village clay <span className="italic">to the festive thali.</span>
            </h2>
            <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden bg-sand lg:block">
              <SmartImage
                src="/images/products/p13/2.jpg"
                alt="Close-up of hand-painted wheat-leaf motif and golden sequin lace on a Karwa"
                fill
                sizes="40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {steps.map((s, i) => (
            <li key={s.t} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ink/15 py-8 last:border-b sm:py-10">
              <span className="pt-2 text-xs tabular-nums text-ink/40">0{i + 1}</span>
              <div>
                <h3 className="font-display text-3xl text-ink">{s.t}</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-ink/65">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
