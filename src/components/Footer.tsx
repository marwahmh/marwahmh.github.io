import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer id="contact" className="overflow-hidden rounded-t-[2.5rem] bg-ink-900 text-paper-50">
      <div className="container-site py-16 sm:py-20">
        <h2 className="font-display text-4xl font-medium tracking-tight text-paper-50 sm:text-5xl">
          Get in touch
        </h2>
        <p className="mt-3 max-w-md text-base leading-relaxed text-paper-50">
          I’m open to roles in data science, Applied AI, machine learning, analytics and data engineering, and to research collaborations.
        </p>

        <a
          href={profile.email}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent-300 px-5 py-3 font-sans text-sm font-bold text-ink-900 transition hover:-translate-y-0.5 hover:bg-accent-600 hover:text-paper-50"
        >
          <Mail aria-hidden="true" className="h-4 w-4" />
          {profile.email.replace('mailto:', '')}
        </a>

        <div className="mt-8 flex items-center gap-1">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-link">
            <Github aria-hidden="true" className="h-5 w-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-link">
            <Linkedin aria-hidden="true" className="h-5 w-5" />
          </a>
        </div>

        <p className="mt-14 font-sans text-xs text-paper-50/80">
          © {new Date().getFullYear()} {profile.name}. Built with React and Tailwind.
        </p>
      </div>
    </footer>
  );
}
