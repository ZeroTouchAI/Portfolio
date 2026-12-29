import config from '../portfolio.config';
import { linkProps, Reveal, Rich, SectionLabel, sectionIndex } from '../lib';
import { Badge } from './Badge';

const { about } = config;

export function About() {
  return (
    <section id="about" className="section-pad relative py-24 md:py-36">
      <SectionLabel index={sectionIndex('about')} label="About" />
      <div className="grid items-start gap-14 xl:grid-cols-[1fr_auto] xl:gap-16">
        <div>
          <Reveal>
            <h2 className="text-[clamp(2.8rem,6.5vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
              <Rich text={about.greeting} />
            </h2>
          </Reveal>
          <div className="mt-8 max-w-xl space-y-4">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <p className={`leading-relaxed ${i === 0 ? 'text-lg text-ink md:text-xl' : 'text-muted md:text-[17px]'}`}>
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
            {about.buttons.map((b, i) => (
              <a
                key={b.label}
                {...linkProps(b.href)}
                className={
                  i === 0
                    ? 'rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-transform hover:scale-[1.03]'
                    : 'rounded-full border border-ink/15 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-ink'
                }
              >
                {b.label}
              </a>
            ))}
          </Reveal>
        </div>

        <div className="-mt-6 xl:-mt-20">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-10">
            {about.badges.map((b, i) => (
              <Badge key={b.org} badge={b} delay={i * 500} />
            ))}
          </div>
          <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Tap to flip. Drag to swing.
          </p>
        </div>
      </div>

      <Reveal delay={0.1} className="mt-14">
        <dl className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {about.facts.map((f) => (
            <div key={f.label} className="border-t border-line py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{f.label}</dt>
              <dd className="mt-2 text-[15px] font-medium leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
