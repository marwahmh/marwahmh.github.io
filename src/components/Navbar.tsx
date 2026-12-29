import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';
import SectionLink from '@/components/SectionLink';

const links = [
  { section: 'about', label: 'About' },
  { section: 'projects', label: 'Projects' },
  { section: 'experience', label: 'Experience' },
  { section: 'education', label: 'Education' },
  { section: 'skills', label: 'Skills' },
  { section: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu after navigating, and on Escape.
  useEffect(() => setOpen(false), [location.key]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 px-3 pt-3 transition-colors duration-200 ${
        'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main"
        className={`mx-auto w-full max-w-[86rem] rounded-[1.75rem] border border-white/10 bg-night-950/90 shadow-lg backdrop-blur-md transition-shadow duration-300 ${scrolled ? 'shadow-ink-900/25' : 'shadow-ink-900/10'}`}
      >
        <div className="flex h-14 items-center justify-between gap-2 pl-4 pr-1.5 sm:px-6 lg:px-8">
          <SectionLink
            section="about"
            ariaLabel={`${profile.name}, back to top`}
            className="flex shrink-0 items-center rounded-full font-display text-xl font-semibold tracking-tight text-white"
          >
            MS<span className="ml-0.5 text-accent-400">.</span>
          </SectionLink>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <SectionLink key={l.section} section={l.section} className="nav-link whitespace-nowrap">
                {l.label}
              </SectionLink>
            ))}
          </div>

          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="nav-link inline-flex items-center gap-1.5 md:hidden"
          >
            {open ? <X aria-hidden="true" className="h-4 w-4" /> : <Menu aria-hidden="true" className="h-4 w-4" />}
            Menu
          </button>
        </div>

        <ul id="mobile-menu" className={`${open ? 'grid' : 'hidden'} grid-cols-2 gap-1 px-3 pb-3 md:hidden`}>
          {links.map((l) => (
            <li key={l.section} onClick={() => setOpen(false)}>
              <SectionLink
                section={l.section}
                className="nav-link flex w-full justify-center bg-white/5 py-2.5"
              >
                {l.label}
              </SectionLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
