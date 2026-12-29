import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/profile';
import SectionLink from '@/components/SectionLink';

export default function Hero() {

  return (
    <section id="about" className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36">
      <div aria-hidden className="glow -right-24 top-10 h-80 w-80 bg-contrast-500/25" />
      <div aria-hidden className="glow -left-32 bottom-0 h-72 w-72 bg-accent-400/15 [animation-delay:-6s]" />

      <div className="container-site page-enter relative">
        <div className="grid items-center gap-14 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div className="text-center md:text-left">
            <h1 className="font-poster text-[2.35rem] font-extrabold uppercase leading-[1.02] tracking-tight text-ink-900 sm:text-5xl lg:text-[3.6rem]">
              <span className="block">{profile.name.split(' ')[0]}</span>
              <span className="text-outline block">{profile.name.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="mt-4 font-display text-xl font-semibold tracking-tight text-contrast-600 sm:text-2xl">{profile.role}</p>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-600 md:mx-0">{profile.intro}</p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <SectionLink section="projects" className="btn-primary">
                View projects
                <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </SectionLink>
              <SectionLink section="contact" className="btn-secondary">
                Get in touch
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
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

          <div className="relative mx-auto w-56 sm:w-72 lg:w-80">
            <div aria-hidden className="absolute inset-x-[-12%] bottom-[-6%] top-[18%] rounded-full bg-accent-400" />
            <div aria-hidden className="absolute -right-6 -top-6 h-24 w-24 rounded-full border-2 border-dashed border-contrast-500/60" />
            <img
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              width={640}
              height={640}
              className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl shadow-ink-900/20"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
