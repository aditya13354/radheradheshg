import { SmartImage } from '@/components/ui/SmartImage';
import { Reveal } from '@/components/ui/Reveal';

const members = [1, 2, 3, 4, 5, 6, 7].map((n) => `/images/team/member-${n}.jpg`);

export function TeamSection() {
  return (
    <section className="section pt-0 sm:pt-0 lg:pt-0">
      <div className="container-px">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="eyebrow">The women of Radhe Radhe</span>
            <h2 className="heading-lg mt-5 text-ink">
              Neighbours first, <span className="italic text-maroon">colleagues second.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-ink/70 lg:col-span-4 lg:col-start-9">
            Most of our members live within walking distance of the centre. They shape, paint, fill
            and pack around their own household routines, and are paid for every piece they finish.
          </p>
        </Reveal>

        <Reveal className="media mt-12 aspect-[4/3] sm:aspect-[16/9]">
          <SmartImage
            src="/images/team/group-outside.jpg"
            alt="Members of Radhe Radhe Self Help Group holding their Karwas outside the group centre"
            fill
            sizes="(max-width: 1320px) 100vw, 1320px"
            className="object-cover"
          />
        </Reveal>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <Reveal className="media aspect-[4/3]">
            <SmartImage src="/images/team/group-workshop.jpg" alt="The group inside the workshop with festive stock" fill sizes="50vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.08} className="media aspect-[4/3]">
            <SmartImage src="/images/team/workshop-packing.jpg" alt="Members painting and packing on the workshop floor" fill sizes="50vw" className="object-cover object-top" />
          </Reveal>
        </div>
      </div>

      <div className="container-px mt-20">
        <h3 className="eyebrow">At the centre</h3>
      </div>
      <ul className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:px-8 lg:container-px lg:grid lg:grid-cols-7 lg:overflow-visible">
        {members.map((src, i) => (
          <li key={src} className="w-[42vw] shrink-0 snap-start sm:w-[26vw] lg:w-auto">
            <div className="media aspect-[3/4]">
              <SmartImage src={src} alt={`A member of the group with the group lead, photo ${i + 1}`} fill sizes="(max-width: 1024px) 42vw, 14vw" className="object-cover" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
