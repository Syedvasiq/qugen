import React from "react";

const featured = {
  img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200",
  alt: "Dr. Arjun Mehta, Chief Scientific Officer, QUGEN",
  title: "Advancing Indian Pharma: A Conversation with Dr. Arjun Mehta, Chief Scientific Officer, QUGEN Research Science",
  body: "We spoke with Dr. Mehta to understand his strategy for building the next generation of affordable specialty medicines and his vision for making India a global leader in pharmaceutical innovation.",
  date: "June 2, 2026",
};

const cards = [
  {
    img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=800",
    alt: "Dr. Vikram Nair",
    title: "Navigating Regulatory Excellence: A Conversation with Dr. Vikram Nair,...",
    date: "May 18, 2026",
  },
  {
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800",
    alt: "Dr. Rohan Sharma",
    title: "Clinical Trials in India: A Conversation with Dr. Rohan Sharma,...",
    date: "May 5, 2026",
  },
  {
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800",
    alt: "Dr. Priya Kapoor",
    title: "GMP Excellence: A Conversation with Dr. Priya Kapoor, VP of Manufacturing...",
    date: "April 22, 2026",
  },
];

export default function Perspectives() {
  return (
    <section className="persp-section">

      {/* ── Header row — full width with side padding ── */}
      <div className="persp-header">
        <h2 className="persp-section-title">Perspectives</h2>
        <a href="#perspectives" className="persp-see-all">SEE ALL &nbsp;→</a>
      </div>

      {/* ── Featured card — full width ── */}
      <div className="persp-featured">
        {/* Left: clean photo, no overlay */}
        <div className="persp-feat-img">
          <img src={featured.img} alt={featured.alt} />
        </div>

        {/* Right: content */}
        <div className="persp-feat-content">
          <h3 className="persp-feat-title">{featured.title}</h3>
          <p className="persp-feat-body">{featured.body}</p>
          <div className="persp-feat-footer">
            <time className="persp-date">{featured.date}</time>
            <a href="#read" className="persp-read-more">READ MORE &nbsp;→</a>
          </div>
        </div>
      </div>

      {/* ── 3 small cards — full width grid ── */}
      <div className="persp-grid">
        {cards.map((c, i) => (
          <article className="persp-card" key={i}>
            {/* Clean photo, no overlay */}
            <div className="persp-card-img">
              <img src={c.img} alt={c.alt} />
            </div>
            <div className="persp-card-body">
              <h4 className="persp-card-title">{c.title}</h4>
              <time className="persp-date">{c.date}</time>
            </div>
          </article>
        ))}
      </div>

    </section>
  );
}
