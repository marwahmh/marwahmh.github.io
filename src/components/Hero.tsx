import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/profile';
import SectionLink from '@/components/SectionLink';

export default function Hero() {
  const initial = profile.name.trim()[0] ?? 'M';

  return (
    <section id="about" className="relative overflow-hidden pb-10 pt-28 sm:pb-14 sm:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_20%,rgba(162,174,157,0.3),transparent_48%),radial-gradient(ellipse_at_10%_70%,rgba(240,184,184,0.04),transparent_55%),radial-gradient(ellipse_at_90%_80%,rgba(55,105,102,0.08),transparent_38%)]"
      />
      <div className="container-site animate-fade-in-up">
        <div className="flex flex-col-reverse items-center gap-8 md:flex-row md:items-center md:justify-between md:gap-14">
          <div className="max-w-2xl text-center md:text-left">
            <h1 className="font-display text-5xl font-medium leading-[0.98] tracking-tight text-ink-900 sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 font-sans text-lg font-semibold tracking-tight text-contrast-700 sm:text-xl">
              {profile.role}
            </p>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg md:mx-0">
              {profile.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <SectionLink section="projects" className="btn-primary">
                View projects
                <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </SectionLink>
              <div className="flex items-center gap-2">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-link">
                  <Github aria-hidden="true" className="h-5 w-5" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-link">
                  <Linkedin aria-hidden="true" className="h-5 w-5" />
                </a>
                <a href={profile.email} aria-label="Email" className="icon-link">
                  <Mail aria-hidden="true" className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Portrait: set the path in src/data/profile.ts */}
          <div className="shrink-0 px-4 pb-2 pt-2">
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 rotate-6 rounded-[2.5rem] bg-accent-300/20" />
              <div
                aria-hidden
                className="absolute -inset-2 -rotate-3 rounded-[2.5rem] border border-sage/70 bg-sage/20"
              />
              {profile.portrait ? (
                <img
                  src={profile.portrait}
                  alt={`Portrait of ${profile.name}`}
                  width={640}
                  height={640}
                  className="relative h-44 w-44 rounded-[2rem] object-cover shadow-xl sm:h-64 sm:w-64 lg:h-80 lg:w-80"
                />
              ) : (
                <div className="relative flex h-44 w-44 items-center justify-center rounded-[2rem] border border-dashed border-paper-300 bg-paper-100 shadow-inner sm:h-64 sm:w-64 lg:h-80 lg:w-80">
                  <span className="font-display text-7xl text-accent-600/70">{initial}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
