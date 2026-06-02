"use client";

const articles = [
  {
    img: "https://images.unsplash.com/photo-1628595351029-c2bf17511435?q=80&w=600",
    alt: "Pharmaceutical chemistry lab",
    title: "From Lab to Shelf: How QUGEN's End-to-End Manufacturing Ensures Quality",
    date: "May 27, 2026",
    readMore: false,
  },
  {
    img: "https://images.unsplash.com/photo-1576671081837-49000212a370?q=80&w=600",
    alt: "Scientist with microscope",
    title: "How QUGEN's Upgraded Quality Platform Ensures Consistent Drug Safety",
    date: "May 25, 2026",
    readMore: false,
  },
  {
    img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=600",
    alt: "Pharma manufacturing facility",
    title: "QUGEN Expands Manufacturing Capacity Across New Therapeutic Areas",
    date: "May 19, 2026",
    readMore: false,
  },
  {
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600",
    alt: "Director interview",
    title: "Interview with Dr. Arjun Mehta: QUGEN's Vision for Indian Pharma",
    date: "May 19, 2026",
    readMore: false,
  },
  {
    img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=600",
    alt: "Medicine packaging",
    title: "QUGEN's Integrated Model: Linking Research, Development and Distribution",
    date: "May 18, 2026",
    readMore: false,
  },
  {
    img: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=600",
    alt: "Quality control in pharma",
    title: "Confidence Behind Clean Audit Records: QUGEN's Quality Commitment",
    date: "May 18, 2026",
    readMore: true,
  },
  {
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600",
    alt: "Scientists in laboratory",
    title: "QUGEN Integrates Scale, Processes and Values to Deliver Better Medicines",
    date: "May 18, 2026",
    readMore: false,
  },
  {
    img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=600",
    alt: "Lab researchers",
    title: "QUGEN Supports a More Connected Life Sciences Ecosystem in India",
    date: "May 18, 2026",
    readMore: false,
  },
];

export default function SharedJourney() {
  return (
    <section className="sj-section">
      <div className="sj-inner">

        {/* Header */}
        <div className="sj-header">
          <h2 className="sj-title">Shared Journey</h2>
          <a href="#shared-journey" className="sj-see-all">SEE ALL &nbsp;→</a>
        </div>

        {/* 4-col × 2-row grid */}
        <div className="sj-grid">
          {articles.map((a, i) => (
            <article className="sj-card" key={i}>
              <div className="sj-card__img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.img}
                  alt={a.alt}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <div className="sj-card__body">
                <h3 className="sj-card__title">{a.title}</h3>
                <div className="sj-card__footer">
                  <time className="sj-card__date">{a.date}</time>
                  {a.readMore && (
                    <a href="#read" className="sj-card__read-more">
                      READ MORE &nbsp;→
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
