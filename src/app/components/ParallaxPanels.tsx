"use client";

import { useEffect, useRef } from "react";

const panels = [
  {
    number: "01",
    heading: "Our Promise",
    body: "At QUGEN Research Science, we promise to deliver medicines that meet the highest standards of quality, safety, and efficacy. Every product we manufacture is a commitment to the patients who depend on us — a promise that their health is our highest priority.",
    visual: (
      <div className="pp-visual pp-visual--grid4">
        <div className="pp-tile">
          <span className="pp-tile__icon">💊</span>
          <span>Affordable Generics</span>
        </div>
        <div className="pp-tile">
          <span className="pp-tile__icon">🧬</span>
          <span>Advanced Formulations</span>
        </div>
        <div className="pp-tile">
          <span className="pp-tile__icon">🏭</span>
          <span>GMP Manufacturing</span>
        </div>
        <div className="pp-tile">
          <span className="pp-tile__icon">🌍</span>
          <span>Global Reach</span>
        </div>
      </div>
    ),
  },
  {
    number: "02",
    heading: "Our Values",
    body: "We are guided by integrity, innovation, and inclusivity. From our R&D labs to our distribution network, every decision at QUGEN is rooted in a deep respect for life, a commitment to science, and a belief that quality healthcare should be accessible to all.",
    visual: (
      <div className="pp-visual pp-visual--values">
        {[
          { icon: "🔬", label: "Innovation", desc: "Pushing boundaries in drug discovery and formulation." },
          { icon: "🤝", label: "Integrity", desc: "Transparent, ethical practices in everything we do." },
          { icon: "♾️",  label: "Inclusivity", desc: "Medicines for every patient, in every community." },
          { icon: "⭐", label: "Excellence", desc: "Uncompromising quality at every stage of production." },
        ].map((v) => (
          <div className="pp-value-card" key={v.label}>
            <span className="pp-value-card__icon">{v.icon}</span>
            <strong>{v.label}</strong>
            <p>{v.desc}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    number: "03",
    heading: "Our Mission",
    body: "Our mission is to make life-saving medicines accessible to every Indian patient and beyond — through cutting-edge pharmaceutical manufacturing, relentless R&D investment, and a distribution network that reaches the last mile. We exist to heal.",
    visual: (
      <div className="pp-visual pp-visual--mission">
        <div className="pp-stat-ring">
          <div className="pp-stat-ring__center">
            <span className="pp-stat-ring__num">500+</span>
            <span className="pp-stat-ring__label">Formulations</span>
          </div>
        </div>
        <div className="pp-mission-stats">
          <div className="pp-mstat"><span>15+</span><p>Therapeutic Areas</p></div>
          <div className="pp-mstat"><span>20+</span><p>Years of Excellence</p></div>
          <div className="pp-mstat"><span>WHO</span><p>GMP Certified</p></div>
          <div className="pp-mstat"><span>30+</span><p>Export Markets</p></div>
        </div>
      </div>
    ),
  },
  {
    number: "04",
    heading: "Director's Message",
    body: `"At QUGEN, we believe that every medicine we manufacture carries a responsibility far greater than business. It carries hope. Since our founding, we have been driven by a singular purpose — to bring world-class pharmaceutical solutions within reach of every patient in India and across the globe.

Our journey has been one of relentless innovation, disciplined quality, and unwavering commitment to the communities we serve. As we grow, our promise remains the same: science in service of humanity."`,
    isDirector: true,
    directorName: "Dr. Rajiv Sharma",
    directorTitle: "Founder & Managing Director, QUGEN Research Science",
    visual: (
      <div className="pp-visual pp-visual--director">
        <div className="pp-director-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600"
            alt="Dr. Rajiv Sharma, Founder & Managing Director"
          />
          <div className="pp-director-badge">
            <strong>Dr. Rajiv Sharma</strong>
            <span>Founder &amp; Managing Director</span>
          </div>
        </div>
      </div>
    ),
  },
];

export default function ParallaxPanels() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      visualRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.closest(".pp-panel")?.getBoundingClientRect();
        if (!rect) return;
        const progress = -rect.top / (window.innerHeight * 0.5);
        const clamp = Math.max(-1, Math.min(1, progress));
        el.style.transform = `translateY(${clamp * 40}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="pp-section" ref={sectionRef}>
      {panels.map((panel, i) => (
        <div className="pp-panel" key={i}>
          <div className="pp-panel__inner">
            {/* Left: text */}
            <div className="pp-text">
              <span className="pp-number">{panel.number}</span>
              <h2 className="pp-heading">{panel.heading}</h2>
              <p className="pp-body">{panel.body}</p>
              {panel.isDirector && (
                <div className="pp-director-credit">
                  <strong>{panel.directorName}</strong>
                  <span>{panel.directorTitle}</span>
                </div>
              )}
            </div>

            {/* Right: visual with parallax */}
            <div
              className="pp-visual-wrap"
              ref={(el) => { visualRefs.current[i] = el; }}
            >
              {panel.visual}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
