"use client";

import { useState } from "react";
import Link from "next/link";

const topLinks = ["Careers", "Newsroom", "Investors", "India"];
const mainLinks = [
  "Who We Are",
  "How We Help",
  "Our Solutions",
  "Therapeutic Areas",
  "Insights Hub",
  "Participate in a Trial",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="nav-wrapper">
      <header className="site-header">
        {/* Logo */}
        <Link className="tf-logo" href="/" aria-label="QUGEN Research Science">
          <strong>QUGEN</strong>
          <span>Research Science</span>
        </Link>

        {/* Desktop nav */}
        <div className="header-links">
          <nav className="utility-nav" aria-label="Utility navigation">
            {topLinks.map((label) => (
              <a href="#" key={label}>{label}</a>
            ))}
            <a className="language-link" href="#">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3.1a15.8 15.8 0 0 0-1.5-3.4A8.1 8.1 0 0 1 18.9 8ZM12 4c.9 1.1 1.6 2.4 1.9 4h-3.8c.3-1.6 1-2.9 1.9-4ZM4.3 14a7.4 7.4 0 0 1 0-4h3.4a16.3 16.3 0 0 0 0 4H4.3Zm.8 2h3.1c.3 1.2.8 2.3 1.5 3.4A8.1 8.1 0 0 1 5.1 16Zm3.1-8H5.1a8.1 8.1 0 0 1 4.6-3.4A15.8 15.8 0 0 0 8.2 8ZM12 20c-.9-1.1-1.6-2.4-1.9-4h3.8c-.3 1.6-1 2.9-1.9 4Zm2.3-6H9.7a14.5 14.5 0 0 1 0-4h4.6a14.5 14.5 0 0 1 0 4Zm0 5.4c.7-1.1 1.2-2.2 1.5-3.4h3.1a8.1 8.1 0 0 1-4.6 3.4Zm1.9-5.4a16.3 16.3 0 0 0 0-4h3.4a7.4 7.4 0 0 1 0 4h-3.4Z" />
              </svg>
              English
            </a>
            <a className="search-link" href="#">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="m20.7 19.3-4.1-4.1a7.5 7.5 0 1 0-1.4 1.4l4.1 4.1 1.4-1.4ZM5 11a6 6 0 1 1 12 0 6 6 0 0 1-12 0Z" />
              </svg>
              Search
            </a>
            <a className="contact-link" href="#contact">Contact Us</a>
          </nav>

          <nav className="primary-nav" aria-label="Primary navigation">
            {mainLinks.map((label) => (
              <a href="#" key={label}>{label}</a>
            ))}
          </nav>
        </div>

        {/* Hamburger — mobile only */}
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className={`mobile-toggle__bar ${open ? "mobile-toggle__bar--top-open" : ""}`} />
          <span className={`mobile-toggle__bar ${open ? "mobile-toggle__bar--mid-open" : ""}`} />
          <span className={`mobile-toggle__bar ${open ? "mobile-toggle__bar--bot-open" : ""}`} />
        </button>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="mobile-nav" role="dialog" aria-label="Mobile navigation">
          <nav className="mobile-nav__primary">
            {mainLinks.map((label) => (
              <a key={label} href="#" className="mobile-nav__link" onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="mobile-nav__divider" />
          <nav className="mobile-nav__utility">
            {topLinks.map((label) => (
              <a key={label} href="#" className="mobile-nav__util-link" onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a href="#contact" className="mobile-nav__contact" onClick={() => setOpen(false)}>
              Contact Us
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
