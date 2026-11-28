import { processSteps } from '@/data/content';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function ProcessTimeline() {
  return (
    <section className="section container-px">
      <SectionHeading
        split
        eyebrow="How We Work"
        title="From Humble Clay to Handcrafted Art"
        subtitle="Every product passes through eight careful stages — each one touched by skilled hands and finished with pride."
      />

      <Reveal>
        <ol className="hairline-grid mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step.title} className="py-8 sm:p-8">
              <span className="font-display text-xl italic text-maroon/70">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-8 font-display text-3xl leading-tight text-ink">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/60">{step.description}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
