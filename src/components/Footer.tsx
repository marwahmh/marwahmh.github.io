import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/profile';
import Reveal from '@/components/Reveal';

export default function Footer() {
  return (
    <footer id="contact" className="px-3 pb-3 pt-4 sm:px-4 sm:pb-4">
      <div className="panel-dark mx-auto max-w-[88rem]">
        <div aria-hidden className="glow -bottom-24 left-1/4 h-80 w-[36rem] bg-contrast-500/35" />
        <div aria-hidden className="glow -right-16 top-0 h-64 w-64 bg-accent-400/15 [animation-delay:-4s]" />
        <div className="container-site relative py-16 sm:py-24">
          <Reveal>
            <h2 className="font-poster text-3xl font-extrabold uppercase leading-[1] tracking-tight text-white sm:text-5xl">
              Let’s build
              <span className="block text-ink-400">something together</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-paper-300">
              I’m open to roles in data science, Applied AI, machine learning, analytics and data engineering, and to research
              collaborations.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={profile.email}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-sans text-sm font-bold text-ink-900 transition duration-300 hover:-translate-y-0.5 hover:bg-accent-400"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                {profile.email.replace('mailto:', '')}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                <Github aria-hidden="true" className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                <Linkedin aria-hidden="true" className="h-5 w-5" />
              </a>
            </div>
          </Reveal>

          <div className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {profile.name}
            </p>
            <p>Built with React and Tailwind</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
