import { additional, keyTools, technicalSkills } from '@/data/profile';
import { TechIcon, TechnologyStack } from '@/components/TechnologyStack';
import Reveal from '@/components/Reveal';

const pad = (n: number) => String(n).padStart(2, '0');

/** "English (Fluent, C2)" -> name and level. */
function parseLanguage(entry: string) {
  const match = entry.match(/^([^(]+)\((.+)\)$/);
  return { name: (match?.[1] ?? entry).trim(), level: (match?.[2] ?? '').trim() };
}

/** A slow, endless strip of tool logos. It pauses on hover and stays still with reduced motion. */
function ToolStrip({ items }: { items: string[] }) {
  const Row = ({ hidden }: { hidden?: boolean }) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-3 pr-3">
      {items.map((name) => (
        <li key={name} className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-1.5 pr-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
            <TechIcon name={name} className="h-4 w-4" />
          </span>
          <span className="whitespace-nowrap text-sm font-semibold text-paper-100">{name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="group relative mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="tool-strip flex w-max group-hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="px-3 py-4 sm:px-4">
      <div className="panel-dark mx-auto max-w-[88rem] py-14 sm:py-20">
        <div aria-hidden className="glow right-[8%] top-1/4 h-96 w-96 bg-contrast-500/40" />
        <div aria-hidden className="glow bottom-0 right-1/3 h-64 w-64 bg-accent-400/15 [animation-delay:-7s]" />
        <div className="container-site relative">
          <Reveal>
            <h2 className="font-poster text-2xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-4xl">
              Technical <span className="text-outline">skills</span>
            </h2>
          </Reveal>
        </div>

        <ToolStrip items={keyTools} />

        <div className="container-site relative mt-12">
          <ul className="border-b border-white/10">
            {technicalSkills.map((group, index) => (
              <Reveal as="li" key={group.category} delay={index * 80}>
                <div className="grid gap-4 border-t border-white/10 py-7 transition-colors duration-500 hover:bg-white/[0.03] sm:px-3 md:grid-cols-[16rem_minmax(0,1fr)] md:items-center md:gap-10">
                  <h3 className="flex items-baseline gap-4 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    <span className="font-poster text-sm font-extrabold text-accent-400">{pad(index + 1)}</span>
                    {group.category}
                  </h3>
                  <TechnologyStack items={group.items} tone="dark" />
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-14">
            <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">Languages</h3>
            <dl className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
              {additional.languages.map((entry, index) => {
                const language = parseLanguage(entry);
                return (
                  <div key={entry} className={index > 0 ? 'sm:pl-8' : ''}>
                    <dt className="font-display text-lg font-semibold text-white">{language.name}</dt>
                    <dd className="mt-1 text-sm text-paper-300">{language.level}</dd>
                  </div>
                );
              })}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
