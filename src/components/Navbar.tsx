import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { profile } from '@/data/profile';

const links = [
  { href: '/#about', label: 'About' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#contact', label: 'Contact' },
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
        scrolled
          ? 'bg-paper-50/70 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between rounded-full border border-paper-200/80 bg-rosewash/95 px-4 shadow-sm shadow-ink-900/5 backdrop-blur-md sm:px-6">
        <a
          href="/#top"
          aria-label={`${profile.name} home`}
          className="flex items-center font-display text-lg font-semibold tracking-tight text-ink-900"
        >
          MS<span className="ml-0.5 text-contrast-600">.</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={profile.cvUrl}
          download
          className="hidden items-center gap-2 rounded-full border border-paper-300 bg-paper-100/70 px-4 py-2 text-sm font-bold text-ink-700 transition hover:border-accent-600 hover:text-accent-700 sm:inline-flex"
        >
          <Download className="h-4 w-4" />
          CV
        </a>
      </nav>

      {/* Mobile nav */}
      <div className="mx-auto mt-2 w-fit max-w-full overflow-hidden rounded-full border border-paper-200/80 bg-paper-50/95 shadow-sm shadow-ink-900/5 backdrop-blur-md md:hidden">
        <div className="flex max-w-[calc(100vw-1.5rem)] items-center gap-1 overflow-x-auto px-2 py-1">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link whitespace-nowrap">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
