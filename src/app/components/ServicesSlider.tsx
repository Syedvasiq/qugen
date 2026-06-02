"use client";

import { useRef } from "react";

const services = [
  {
    title: "Drug Formulation\n& Development",
    svg: (
      <svg viewBox="0 0 80 80" fill="none">
        <rect x="28" y="12" width="24" height="40" rx="4" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M28 32 L52 32" stroke="currentColor" strokeWidth="2"/>
        <circle cx="36" cy="44" r="3" fill="currentColor" opacity="0.6"/>
        <circle cx="44" cy="44" r="3" fill="currentColor" opacity="0.6"/>
        <path d="M34 68 L46 68 M40 60 L40 68" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "cGMP Drug Substance &\nDrug Product Testing &\nRelease",
    svg: (
      <svg viewBox="0 0 80 80" fill="none">
        <rect x="20" y="18" width="18" height="44" rx="3" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="29" cy="48" r="5" fill="currentColor" opacity="0.5"/>
        <circle cx="29" cy="38" r="3" fill="currentColor" opacity="0.3"/>
        <circle cx="51" cy="42" r="10" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="51" cy="42" r="4" fill="currentColor" opacity="0.4"/>
        <line x1="58" y1="50" x2="65" y2="58" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Excipient & Raw\nMaterials Testing\nand Release",
    svg: (
      <svg viewBox="0 0 80 80" fill="none">
        <path d="M40 15 L55 38 L25 38 Z" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <circle cx="40" cy="52" r="10" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="40" cy="38" r="3" fill="currentColor" opacity="0.6"/>
        <circle cx="52" cy="44" r="3" fill="currentColor" opacity="0.4"/>
        <circle cx="28" cy="44" r="3" fill="currentColor" opacity="0.4"/>
      </svg>
    ),
  },
  {
    title: "Genetic Quality\nControl Testing",
    svg: (
      <svg viewBox="0 0 80 80" fill="none">
        <ellipse cx="40" cy="40" rx="22" ry="22" stroke="currentColor" strokeWidth="2.5"/>
        <ellipse cx="40" cy="40" rx="12" ry="12" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
        <circle cx="26" cy="32" r="3" fill="currentColor" opacity="0.6"/>
        <circle cx="54" cy="32" r="3" fill="currentColor" opacity="0.6"/>
        <circle cx="30" cy="50" r="3" fill="currentColor" opacity="0.4"/>
        <circle cx="50" cy="50" r="3" fill="currentColor" opacity="0.4"/>
        <circle cx="40" cy="40" r="3" fill="currentColor"/>
      </svg>
    ),
  },
  {
    title: "Extractables &\nLeachables Testing",
    svg: (
      <svg viewBox="0 0 80 80" fill="none">
        <circle cx="28" cy="40" r="10" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="28" cy="40" r="3" fill="currentColor" opacity="0.5"/>
        <path d="M42 28 L65 20 M42 35 L65 32 M42 42 L65 44 M42 49 L65 56"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Stability Testing\nServices",
    svg: (
      <svg viewBox="0 0 80 80" fill="none">
        <path d="M15 60 Q25 20 40 40 Q55 60 65 20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <circle cx="40" cy="40" r="4" fill="currentColor" opacity="0.6"/>
        <circle cx="55" cy="32" r="3" fill="currentColor" opacity="0.4"/>
        <circle cx="25" cy="45" r="3" fill="currentColor" opacity="0.4"/>
      </svg>
    ),
  },
  {
    title: "Microbiology &\nSterility Testing",
    svg: (
      <svg viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="20" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="34" cy="34" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="48" cy="36" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="38" cy="48" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="34" cy="34" r="2" fill="currentColor" opacity="0.4"/>
        <circle cx="48" cy="36" r="1.5" fill="currentColor" opacity="0.4"/>
      </svg>
    ),
  },
  {
    title: "Packaging &\nContainer Testing",
    svg: (
      <svg viewBox="0 0 80 80" fill="none">
        <rect x="18" y="28" width="44" height="34" rx="4" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M18 40 L62 40" stroke="currentColor" strokeWidth="2"/>
        <path d="M30 28 L30 18 L50 18 L50 28" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <circle cx="40" cy="52" r="4" fill="currentColor" opacity="0.5"/>
      </svg>
    ),
  },
];

export default function ServicesSlider() {
  const trackRef = useRef<HTMLDivElement>(null);

  const CARD_W = 220; // card width + gap approx
  const SCROLL_BY = CARD_W * 3;

  const scrollLeft = () => {
    trackRef.current?.scrollBy({ left: -SCROLL_BY, behavior: "smooth" });
  };

  const scrollRight = () => {
    trackRef.current?.scrollBy({ left: SCROLL_BY, behavior: "smooth" });
  };

  return (
    <section className="svc-section">
      {/* decorative arc lines top-right */}
      <div className="svc-deco" aria-hidden="true">
        {[0,1,2,3,4].map(i => (
          <div key={i} className="svc-deco__arc" style={{ width: `${140 + i*30}px`, height: `${140 + i*30}px` }} />
        ))}
      </div>

      <div className="svc-inner">
        <h2 className="svc-title">
          One partner for your entire<br />medicine manufacturing journey
        </h2>

        {/* Slider row */}
        <div className="svc-slider">
          {/* Prev */}
          <button className="svc-arrow svc-arrow--prev" onClick={scrollLeft} aria-label="Previous services">
            &#8249;
          </button>

          {/* Track */}
          <div className="svc-track" ref={trackRef}>
            {services.map((s, i) => (
              <div className="svc-card" key={i}>
                <div className="svc-card__icon">{s.svg}</div>
                <p className="svc-card__title">{s.title}</p>
              </div>
            ))}
          </div>

          {/* Next */}
          <button className="svc-arrow svc-arrow--next" onClick={scrollRight} aria-label="Next services">
            &#8250;
          </button>
        </div>

        {/* CTA */}
        <div className="svc-cta-wrap">
          <a href="#services" className="svc-cta">EXPLORE ALL SERVICES</a>
        </div>
      </div>
    </section>
  );
}
