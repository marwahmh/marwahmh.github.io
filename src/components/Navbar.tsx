import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';
import SectionLink from '@/components/SectionLink';

const links = [
  { section: 'about', label: 'About', desktopOnly: true },
  { section: 'projects', label: 'Projects' },
  { section: 'experience', label: 'Experience' },
  { section: 'skills', label: 'Skills' },
  { section: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 px-3 pt-3 transition-colors duration-200 ${
        scrolled ? 'bg-paper-50/70 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 rounded-full border border-paper-200/80 bg-rosewash/95 pl-4 pr-1.5 shadow-sm shadow-ink-900/5 backdrop-blur-md sm:px-6"
      >
        <SectionLink
          section="about"
          ariaLabel={`${profile.name}, back to top`}
          className="flex shrink-0 items-center rounded-full font-display text-lg font-semibold tracking-tight text-ink-900"
        >
          MS<span className="ml-0.5 text-contrast-600">.</span>
        </SectionLink>

        <div className="flex min-w-0 items-center overflow-x-auto sm:gap-1">
          {links.map((l) => (
            <SectionLink
              key={l.section}
              section={l.section}
              className={`nav-link whitespace-nowrap ${l.desktopOnly ? 'hidden md:inline-flex' : ''}`}
            >
              {l.label}
            </SectionLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
