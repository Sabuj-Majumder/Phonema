import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * A link to a section of the current page. The site uses "#/…" addresses for its pages (HashRouter), so a plain
 * "#section" link would open a page that does not exist. This scrolls to the section and moves keyboard focus to it.
 */
export function JumpLink({
  to,
  className,
  current,
  children,
}: {
  to: string;
  className?: string;
  current?: boolean;
  children: ReactNode;
}) {
  const { pathname } = useLocation();
  return (
    <a
      href={`#${pathname}`}
      className={className}
      aria-current={current ? 'true' : undefined}
      onClick={(e) => {
        e.preventDefault();
        const el = document.getElementById(to);
        if (!el) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
      }}
    >
      {children}
    </a>
  );
}
