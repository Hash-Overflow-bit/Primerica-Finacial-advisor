"use client";

import { useState } from "react";
import Link from "next/link";

const navItems = [
  {
    label: "About",
    href: "#",
    dropdown: [
      { label: "About Us", href: "/about-us" },
      { label: "Our Culture", href: "/our-culture" },
      { label: "Our Values", href: "/our-values" },
    ],
  },
  {
    label: "Concepts",
    href: "#",
    dropdown: [
      { label: "How Money Works\u2122", href: "/how-money-works" },
      { label: "High Cost of Waiting", href: "/high-cost-of-waiting" },
      { label: "Investment", href: "/investment" },
    ],
  },
  {
    label: "Solutions",
    href: "#",
    dropdown: null,
  },
  {
    label: "Corporate",
    href: "#",
    dropdown: [
      { label: "Careers", href: "/careers" },
      { label: "Community", href: "/community" },
      { label: "Household", href: "/household" },
    ],
  },
  {
    label: "Access My Account",
    href: "#",
    dropdown: null,
  },
  {
    label: "Find a Rep",
    href: "#",
    dropdown: null,
  },
];

const utilityLinks = [
  { label: "Español", href: "#" },
  { label: "Claims", href: "#" },
  { label: "PFSI Disclosures", href: "#" },
  { label: "BrokerCheck", href: "#" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
    setOpenDropdown(null);
  };

  const toggleDropdown = (label) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  const closeAll = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <>
      <nav className="navbar">
        {/* Logo */}
        <Link href="/" className="navbar__logo" onClick={closeAll}>
          <span className="navbar__logo-text">Primerica</span>
        </Link>

        {/* Desktop nav links */}
        <ul className="navbar__nav navbar__nav--desktop">
          {navItems.map((item) => (
            <li className="navbar__item" key={item.label}>
              <Link href={item.href} className="navbar__link">
                {item.label}
                {item.dropdown && (
                  <svg
                    className="navbar__link-chevron"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                )}
              </Link>
              {item.dropdown && (
                <div className="dropdown">
                  {item.dropdown.map((sub) => (
                    <Link key={sub.label} href={sub.href} className="dropdown__link">
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Desktop utility links */}
        <div className="navbar__utility navbar__utility--desktop">
          {utilityLinks.map((link, i) => (
            <span key={link.label} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && <span className="navbar__utility-separator" />}
              <Link href={link.href} className="navbar__utility-link">
                {link.label}
              </Link>
            </span>
          ))}
        </div>

        {/* Hamburger toggle */}
        <button
          className={`navbar__toggle ${menuOpen ? "navbar__toggle--open" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`mobile-overlay ${menuOpen ? "mobile-overlay--visible" : ""}`}
        onClick={closeAll}
      />

      {/* Mobile drawer */}
      <div className={`mobile-drawer ${menuOpen ? "mobile-drawer--open" : ""}`}>
        <ul className="mobile-drawer__nav">
          {navItems.map((item) => (
            <li className="mobile-drawer__item" key={item.label}>
              {item.dropdown ? (
                <>
                  <button
                    className="mobile-drawer__link"
                    onClick={() => toggleDropdown(item.label)}
                    aria-expanded={openDropdown === item.label}
                  >
                    {item.label}
                    <svg
                      className={`mobile-drawer__chevron ${openDropdown === item.label ? "mobile-drawer__chevron--open" : ""}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <div
                    className={`mobile-drawer__dropdown ${openDropdown === item.label ? "mobile-drawer__dropdown--open" : ""}`}
                  >
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className="mobile-drawer__sublink"
                        onClick={closeAll}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link href={item.href} className="mobile-drawer__link" onClick={closeAll}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile utility links */}
        <div className="mobile-drawer__utility">
          {utilityLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="mobile-drawer__utility-link"
              onClick={closeAll}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
