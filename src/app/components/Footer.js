import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Three Columns Row */}
        <div className="footer__grid">
          {/* Column 1 */}
          <div className="footer__col">
            <h4 className="footer__col-heading">Primerica</h4>
            <ul className="footer__list">
              <li>
                <Link href="#" className="footer__link">
                  Privacy & Security
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link">
                  Important Disclosures
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link">
                  Primerica Mortgage, LLC (NMLS ID #1723477) Disclosures
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link">
                  NMLSConsumerAccess.com
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="footer__col">
            <ul className="footer__list footer__list--no-head">
              <li>
                <Link href="#" className="footer__link">
                  ADA Statement
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link footer__link--external">
                  HR
                  <svg className="footer__external-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link footer__link--external">
                  Primerica Health Plan Transparency Information
                  <svg className="footer__external-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="footer__col">
            <ul className="footer__list footer__list--no-head">
              <li>
                <Link href="#" className="footer__link">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link">
                  News & Insights
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link">
                  Find a Rep
                </Link>
              </li>
              <li>
                <Link href="#" className="footer__link">
                  Form CRS
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <div className="footer__copyright">
            <span>&copy; 2026 Primerica</span>
            <a href="https://www.primerica.com" className="footer__bottom-link" target="_blank" rel="noopener noreferrer">
              www.primerica.com
            </a>
          </div>

          <div className="footer__socials">
            {/* Twitter/X */}
            <a href="#" className="footer__social-icon" aria-label="Twitter X">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* Facebook */}
            <a href="#" className="footer__social-icon" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="footer__social-icon" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            {/* YouTube */}
            <a href="#" className="footer__social-icon" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.53 3.5 12 3.5 12 3.5s-7.53 0-9.388.555A3.003 3.003 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.47 20.5 12 20.5 12 20.5s7.53 0 9.388-.555a3.003 3.003 0 0 0 2.11-2.108C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" className="footer__social-icon" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
