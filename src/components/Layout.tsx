import { useEffect, type ReactNode } from 'react';
import { JumpLink } from './JumpLink';
import { Link, NavLink, useLocation } from 'react-router-dom';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <header className="site-header no-print">
        <JumpLink to="main" className="skip-link">
          Skip to main content
        </JumpLink>
        <div className="container header-inner">
          <Link to="/" className="brand">
            <img className="brand-logo" src="brand/logo-mark.png" alt="" width={291} height={240} />
            <span className="brand-name">Phonema</span>
            <span className="brand-tag">English listening practice</span>
            <span className="visually-hidden"> – home</span>
          </Link>
          <nav aria-label="Main">
            <ul className="nav-list">
              <li>
                <NavLink to="/" end>
                  Tests
                </NavLink>
              </li>
              <li>
                <NavLink to="/teacher-guide">Teacher guide</NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {children}
      </main>

      <footer className="site-footer no-print">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Link to="/" className="brand brand-footer" aria-label="Phonema – home">
              <span className="brand-tile" aria-hidden="true">
                <img className="brand-logo" src="brand/logo-mark.png" alt="" width={291} height={240} />
              </span>
              <span className="brand-name">Phonema</span>
            </Link>
            <p>Listen. Understand. Reflect. Structured listening practice for adult learners of English.</p>
          </div>
          <nav aria-label="Footer" className="footer-nav">
            <Link to="/">Listening tests</Link>
            <Link to="/teacher-guide">Teacher guide</Link>
          </nav>
          <div className="footer-legal">
            <p>
              Listening recordings and source questions: Cambridge IELTS 13, 14, 15 and 18 (Cambridge University Press
              &amp; Assessment), used with permission. Some questions have been adapted for this website.
            </p>
            <p>
              Phonema is a general listening practice resource. It is not an official IELTS product and is not
              affiliated with Cambridge University Press &amp; Assessment, the British Council or IDP.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
