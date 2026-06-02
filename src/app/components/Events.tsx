const events = [
  {
    category: "QUGEN Annual Forum",
    categoryColor: "#1a56db",
    img: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=600",
    title: "QUGEN Annual Pharma Forum 2026",
    date: "December 4, 2026",
  },
  {
    category: "QUGEN Healthcare Summit",
    categoryColor: "#0f172a",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600",
    title: "QUGEN Healthcare Summit: Innovations in Drug Manufacturing",
    date: "April 26, 2026",
  },
  {
    category: "QUGEN Innovation Day",
    categoryColor: "#0ea5e9",
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600",
    title: "QUGEN Executive Breakfast: The Most Important Innovation in Pharma R&D",
    date: "May 11, 2026",
  },
  {
    category: "QUGEN Global Webinar",
    categoryColor: "#7c3aed",
    img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=600",
    title: "Mental Health R&D: A Global Priority for Indian Pharma",
    date: "October 10, 2026",
  },
  {
    category: "QUGEN Global Webinar",
    categoryColor: "#0f172a",
    img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=600",
    title: "Rare Disease Therapies: Innovative Approaches to Finding a Cure",
    date: "July 22, 2026",
  },
  {
    category: "QUGEN Global Webinar",
    categoryColor: "#1e3a8a",
    img: "https://images.unsplash.com/photo-1576671081837-49000212a370?q=80&w=600",
    title: "Moving the Needle on Neuromuscular Disorders & Advanced Formulations",
    date: "June 21, 2026",
  },
];

export default function Events() {
  return (
    <section style={{ background: "#fff", padding: "56px 0 72px" }}>
      {/* Responsive grid styles */}
      <style>{`
        .ev-responsive-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 900px) {
          .ev-responsive-grid { grid-template-columns: repeat(2, 1fr); gap: 18px; }
        }
        @media (max-width: 560px) {
          .ev-responsive-grid { grid-template-columns: 1fr; }
        }
        .ev-card-hover:hover {
          box-shadow: 0 6px 24px rgba(0,0,0,0.12);
          transform: translateY(-2px);
        }
        .ev-card-hover { transition: box-shadow 0.2s, transform 0.2s; }
      `}</style>
      <div style={{ width: "min(1275px, calc(100% - 48px))", margin: "0 auto" }}>

        {/* Header */}
        <h2 style={{ fontSize: "32px", fontWeight: 700, color: "#111", margin: "0 0 28px", letterSpacing: "-0.5px" }}>
          Events
        </h2>

        {/* Grid */}
        <div className="ev-responsive-grid">
          {events.map((e, i) => (
            <article
              key={i}
              className="ev-card-hover"
              style={{
                display: "flex",
                flexDirection: "column",
                borderRadius: "10px",
                overflow: "hidden",
                background: "#fff",
                border: "1px solid #e5e7eb",
                cursor: "pointer",
              }}
            >
              {/* Category banner */}
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                background: e.categoryColor,
                flexShrink: 0,
              }}>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#fff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {e.category}
                </span>
                <a
                  href="#events"
                  style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.9)", textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0 }}
                >
                  SEE ALL &nbsp;→
                </a>
              </div>

              {/* Image */}
              <div style={{ width: "100%", height: "200px", overflow: "hidden", flexShrink: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={e.img}
                  alt={e.title}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
                />
              </div>

              {/* Text */}
              <div style={{ padding: "18px 18px 22px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#111", lineHeight: 1.45, flex: 1 }}>
                  {e.title}
                </h3>
                <time style={{ fontSize: "12px", color: "#888" }}>{e.date}</time>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
