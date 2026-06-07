import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__inner">
        {/* Column 1 — Advisor Image */}
        <div className="hero__col hero__col--image">
          <div className="hero__avatar">
            <Image
              src="/advisor.png"
              alt="MARIANA AMILCAR - PRIMERICA FINANCIAL REPRESENTATIVE"
              width={130}
              height={130}
              className="hero__avatar-img"
              priority
            />
          </div>
        </div>

        {/* Column 2 — Info */}
        <div className="hero__col hero__col--info">
          <h1 className="hero__name">MARIANA AMILCAR</h1>
          <p className="hero__title">PRIMERICA FINANCIAL REPRESENTATIVE</p>

          <p className="hero__address">
            1704 Corporate Dr Ste J, Boynton Beach, FL 33426
          </p>

          {/* 2×2 action grid */}
          <div className="hero__actions">
            <a href="#" className="hero__action">
              <svg
                className="hero__action-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="12 2 22 12 12 22 2 12" />
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
              </svg>
              Directions
            </a>
            <a href="tel:5618794515" className="hero__action">
              <svg
                className="hero__action-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.16 13 19.86 19.86 0 0 1 2.09 4.18 2 2 0 0 1 4.07 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              (561) 879-4515
            </a>
            <a href="mailto:mariana@example.com" className="hero__action">
              <svg
                className="hero__action-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 4l-10 8L2 4" />
              </svg>
              Email Mariana
            </a>
            <a href="#" className="hero__action">
              <svg
                className="hero__action-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Visit website
            </a>
          </div>
        </div>

        {/* Column 3 — CTA Button */}
        <div className="hero__col hero__col--cta">
          <button className="hero__book-btn">Make an appointment</button>
        </div>
      </div>
    </section>
  );
}
