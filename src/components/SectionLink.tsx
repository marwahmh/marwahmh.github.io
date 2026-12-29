import type { MouseEvent, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { scrollToSection } from '@/lib/navigation';

/** Link to a section of the home page that works from any route. */
export default function SectionLink({
  section,
  className,
  children,
  ariaLabel,
}: {
  section: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const { pathname } = useLocation();

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/' && scrollToSection(section)) event.preventDefault();
  };

  return (
    <Link to="/" state={{ section }} onClick={onClick} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
