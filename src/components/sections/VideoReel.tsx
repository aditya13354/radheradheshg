import { LazyVideo } from '@/components/ui/LazyVideo';
import { Reveal } from '@/components/ui/Reveal';
import { videos } from '@/data/content';

interface VideoReelProps {
  limit?: number;
  eyebrow?: string;
  title?: React.ReactNode;
}

export function VideoReel({
  limit,
  eyebrow = 'From the workshop',
  title = (
    <>
      Filmed on a phone, <span className="italic text-maroon">in the middle of the work.</span>
    </>
  ),
}: VideoReelProps) {
  const clips = limit ? videos.slice(0, limit) : videos;

  return (
    <section className="section">
      <div className="container-px">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="heading-lg mt-5 max-w-3xl text-ink">{title}</h2>
        </Reveal>
      </div>

      <ul className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:scroll-px-8 sm:px-8 lg:container-px lg:grid lg:grid-cols-4 lg:gap-x-5 lg:gap-y-12 lg:overflow-visible">
        {clips.map((clip) => (
          <li
            key={clip.src}
className="w-[68vw] shrink-0 snap-start sm:w-[40vw] lg:w-auto"
          >
            <figure>
              <div className="media aspect-[4/5]">
                <LazyVideo src={clip.src} poster={clip.poster} label={clip.title} />
              </div>
              <figcaption className="mt-3">
                <span className="font-display text-xl text-ink">{clip.title}</span>
                <span className="mt-1 block text-sm leading-snug text-ink/65">{clip.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
