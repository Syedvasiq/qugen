import Navbar from "./components/Navbar";
import Image from "next/image";
import ServicesSlider from "./components/ServicesSlider";
import Perspectives from "./components/Perspectives";
import SharedJourney from "./components/SharedJourney";
import Events from "./components/Events";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Navbar />

        <div className="hero-inner">
          <div className="hero-card">
            <h1>Trusted Pharma. Healthier Lives.</h1>
            <p>
              QUGEN Research Science is a leading manufacturer of high-quality
              health medicines, committed to making essential treatments
              accessible to every patient — setting the benchmark alongside
              industry leaders like Cipla and Mankind.
            </p>
            <a className="hero-cta" href="#products">
              Explore Our Products
              <span aria-hidden="true">&rsaquo;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Below-hero section */}
      <section className="below-hero">
        {/* Tagline */}
        <div className="below-hero-tagline">
          <p>
            Manufacture medicines that heal millions.<br />
            Partner with a trusted name in Indian pharmaceutical innovation.
          </p>
        </div>

        {/* Split: image left, content right */}
        <div className="below-hero-split">
          <img
            className="below-hero-image"
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200"
            alt="QUGEN research and manufacturing team collaborating"
          />

          <div className="below-hero-content">
            <span className="below-hero-label">Manufacturing Excellence</span>
            <h2>
              Unmatched formulation expertise built over decades
            </h2>
            <p>
              Deep capabilities spanning more than 15 therapeutic categories —
              from essential generics to advanced specialty medicines — produced
              to the highest GMP standards and trusted by healthcare
              professionals across India.
            </p>
            <a className="below-hero-cta" href="#manufacturing">
              Explore our capabilities
              <span aria-hidden="true">&rsaquo;</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Section 1: content left, image right (boxed) ── */}
      <section className="split-section split-section--text-left">
        <div className="split-section__inner">
          <div className="split-section__text">
            <span className="split-section__label">End-to-End Solutions</span>
            <h2 className="split-section__heading">
              Solutions tailored to<br />accelerate your growth
            </h2>
            <p className="split-section__body">
              Dependable product development and delivery, underpinned by a
              nationwide distribution network, integrated quality ecosystem and
              a people-first approach.
            </p>
            <a className="split-section__cta" href="#solutions">
              Explore our solutions
              <span aria-hidden="true">&rsaquo;</span>
            </a>
          </div>
          <div className="split-section__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1200"
              alt="QUGEN team collaborating on pharmaceutical solutions"
            />
          </div>
        </div>
      </section>

      {/* ── Section 2: image left, content right (boxed) ── */}
      <section className="split-section split-section--image-left">
        <div className="split-section__inner">
          <div className="split-section__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1200"
              alt="QUGEN scientist working in pharmaceutical laboratory"
            />
          </div>
          <div className="split-section__text">
            <span className="split-section__label">Quality &amp; Compliance</span>
            <h2 className="split-section__heading">
              Comprehensive quality services that transform medicine manufacturing
            </h2>
            <p className="split-section__body">
              Quality assurance built on innovation and award-winning processes
              to enhance manufacturing performance and regulatory success across
              every product we make.
            </p>
            <a className="split-section__cta" href="#quality">
              Explore our quality services
              <span aria-hidden="true">&rsaquo;</span>
            </a>
          </div>
        </div>
      </section>
      {/* ── R&D & Innovation section ── */}
      <section className="rnd-section">
        <div className="rnd-inner">

          {/* Top row: heading left, badge right */}
          <div className="rnd-header">
            <div className="rnd-header__left">
              <span className="rnd-label">R&amp;D &amp; Innovation</span>
              <h2 className="rnd-heading">
                We seek out, and solve,<br />tough challenges.
              </h2>
            </div>
            <div className="rnd-badge">
              <svg viewBox="0 0 140 140" width="120" height="120" aria-hidden="true">
                <defs>
                  <path id="arc-top" d="M 20,70 A 50,50 0 0,1 120,70" />
                  <path id="arc-bot" d="M 120,70 A 50,50 0 0,1 20,70" />
                </defs>
                <circle cx="70" cy="70" r="62" fill="none" stroke="#222" strokeWidth="1.5" />
                <text fontSize="9" fontWeight="600" letterSpacing="2" fill="#222" fontFamily="Arial,sans-serif">
                  <textPath href="#arc-top" startOffset="50%" textAnchor="middle">OCCUPATIONAL</textPath>
                </text>
                <text fontSize="9" fontWeight="600" letterSpacing="2" fill="#222" fontFamily="Arial,sans-serif">
                  <textPath href="#arc-bot" startOffset="50%" textAnchor="middle">HEALTH &amp; SAFETY</textPath>
                </text>
              </svg>
              <div className="rnd-badge__center">
                <strong>ISO-45001</strong>
                <span>CERTIFIED</span>
              </div>
            </div>
          </div>

          {/* Cards row */}
          <div className="rnd-cards">

            {/* Stat card 1 */}
            <div className="rnd-stat-card">
              <div className="rnd-stat-card__dots">
                <span></span><span></span><span></span>
              </div>
              <p className="rnd-stat-card__label">R&amp;D<br />EXCELLENCE</p>
              <p className="rnd-stat-card__number">07</p>
              <p className="rnd-stat-card__desc">Top Notch<br />R&amp;D Centers</p>
            </div>

            {/* Stat card 2 */}
            <div className="rnd-stat-card">
              <div className="rnd-stat-card__dots">
                <span></span><span></span><span></span>
              </div>
              <p className="rnd-stat-card__label">QUGEN<br />IMPACT</p>
              <p className="rnd-stat-card__number">43.5</p>
              <p className="rnd-stat-card__desc">Billion units<br />installed capacity</p>
            </div>

            {/* Wide highlight card: photo left + red gradient right */}
            <div className="rnd-highlight-card">
              <img
                className="rnd-highlight-card__img"
                src="https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=800"
                alt="QUGEN scientist at microscope"
              />
              <div className="rnd-highlight-card__content">
                <p className="rnd-highlight-card__label">R&amp;D<br />HIGHLIGHTS</p>
                <h3 className="rnd-highlight-card__heading">
                  First in India to develop and commercialise novel drug formulations
                </h3>
                <a className="rnd-highlight-card__link" href="#rnd">
                  LEARN MORE &rarr;
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* ── Innovating for the world section ── */}
      <section className="innovating-section">
        <Image
          src="https://images.unsplash.com/photo-1581093458791-9f3c3900df7b?q=80&w=2070"
          alt="QUGEN pharmaceutical laboratory"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />
        {/* dark tint */}
        <div className="innovating-tint" />
        {/* frosted glass box */}
        <div className="innovating-box">
          <h2 className="innovating-heading">
            Innovating<br />for the world
          </h2>
          <p className="innovating-body">
            The obsession with innovative healthcare solutions has made QUGEN
            one of the most trusted pharma manufacturers in India. We are
            architects of the future, setting new benchmarks in pharmaceutical
            excellence with drug discovery, advanced formulations, generic APIs,
            and biotechnology.
          </p>
        </div>
      </section>

      {/* ── Flip-card expertise section ── */}
      <section className="expertise-section">
        <div className="expertise-inner">
          <h2 className="expertise-title">
            Deep pharmaceutical expertise across<br />the medicine spectrum
          </h2>
          <div className="expertise-grid">

            {/* Card 1 */}
            <div className="xcard">
              <div className="xcard__inner">
                {/* Front */}
                <div className="xcard__front">
                  <div className="xcard__icon" aria-hidden="true">
                    <svg viewBox="0 0 80 80" fill="none">
                      <circle cx="28" cy="20" r="7" stroke="#555" strokeWidth="2.5"/>
                      <circle cx="52" cy="20" r="7" stroke="#555" strokeWidth="2.5"/>
                      <path d="M28 27 C28 50 52 50 52 27" stroke="#555" strokeWidth="2.5" fill="none"/>
                      <path d="M35 27 L35 58 M45 27 L45 58" stroke="#555" strokeWidth="2.5"/>
                      <circle cx="28" cy="20" r="3" fill="#ed1117"/>
                      <circle cx="52" cy="20" r="3" fill="#9ca3af"/>
                    </svg>
                  </div>
                  <h3 className="xcard__title">Generic Medicines</h3>
                  <p className="xcard__subtitle">High-quality generics across oral,<br />injectable &amp; topical categories.</p>
                  <button className="xcard__plus" aria-label="Learn more about Generic Medicines">+</button>
                </div>
                {/* Back */}
                <div className="xcard__back">
                  <h3 className="xcard__back-title">Generic Medicines</h3>
                  <p className="xcard__back-desc">
                    We manufacture a comprehensive range of high-quality generic medicines
                    across oral solids, injectables, and topicals. Our formulations meet
                    stringent WHO-GMP standards, ensuring consistent efficacy and safety.
                    Trusted by healthcare professionals and patients across India, our
                    generics make essential treatments affordable for everyone.
                  </p>
                  <button className="xcard__close" aria-label="Close">×</button>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="xcard">
              <div className="xcard__inner">
                <div className="xcard__front">
                  <div className="xcard__icon" aria-hidden="true">
                    <svg viewBox="0 0 80 80" fill="none">
                      <circle cx="20" cy="55" r="6" stroke="#555" strokeWidth="2.5"/>
                      <circle cx="40" cy="35" r="6" stroke="#555" strokeWidth="2.5"/>
                      <circle cx="60" cy="45" r="6" stroke="#555" strokeWidth="2.5"/>
                      <circle cx="50" cy="20" r="6" stroke="#555" strokeWidth="2.5"/>
                      <line x1="20" y1="55" x2="40" y2="35" stroke="#555" strokeWidth="2"/>
                      <line x1="40" y1="35" x2="60" y2="45" stroke="#555" strokeWidth="2"/>
                      <line x1="40" y1="35" x2="50" y2="20" stroke="#555" strokeWidth="2"/>
                      <circle cx="20" cy="55" r="3" fill="#9ca3af"/>
                      <circle cx="60" cy="45" r="3" fill="#ed1117"/>
                      <circle cx="50" cy="20" r="3" fill="#9ca3af"/>
                    </svg>
                  </div>
                  <h3 className="xcard__title">Specialty Formulations</h3>
                  <p className="xcard__subtitle">Advanced drug delivery systems for<br />complex therapeutic areas.</p>
                  <button className="xcard__plus" aria-label="Learn more about Specialty Formulations">+</button>
                </div>
                <div className="xcard__back">
                  <h3 className="xcard__back-title">Specialty Formulations</h3>
                  <p className="xcard__back-desc">
                    Our specialty portfolio covers modified-release, targeted delivery,
                    and complex formulations for oncology, CNS, and cardiovascular care.
                    We combine cutting-edge R&amp;D with precision manufacturing to develop
                    therapies that address unmet clinical needs. Each formulation is
                    rigorously validated for bioavailability, stability, and patient safety.
                  </p>
                  <button className="xcard__close" aria-label="Close">×</button>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="xcard">
              <div className="xcard__inner">
                <div className="xcard__front">
                  <div className="xcard__icon" aria-hidden="true">
                    <svg viewBox="0 0 80 80" fill="none">
                      <rect x="18" y="30" width="44" height="28" rx="4" stroke="#555" strokeWidth="2.5"/>
                      <path d="M30 30 L30 22 Q40 14 50 22 L50 30" stroke="#555" strokeWidth="2.5" fill="none"/>
                      <line x1="40" y1="38" x2="40" y2="50" stroke="#555" strokeWidth="2.5"/>
                      <line x1="34" y1="44" x2="46" y2="44" stroke="#555" strokeWidth="2.5"/>
                      <circle cx="40" cy="44" r="3" fill="#ed1117"/>
                    </svg>
                  </div>
                  <h3 className="xcard__title">API Manufacturing</h3>
                  <p className="xcard__subtitle">WHO-GMP certified APIs for domestic<br />and international markets.</p>
                  <button className="xcard__plus" aria-label="Learn more about API Manufacturing">+</button>
                </div>
                <div className="xcard__back">
                  <h3 className="xcard__back-title">API Manufacturing</h3>
                  <p className="xcard__back-desc">
                    QUGEN operates state-of-the-art API manufacturing facilities certified
                    by WHO-GMP, serving both the domestic Indian market and global exports.
                    Our synthesis capabilities span a wide range of therapeutic categories
                    with strict quality controls at every production stage. We ensure
                    consistent purity, potency, and regulatory compliance in every batch.
                  </p>
                  <button className="xcard__close" aria-label="Close">×</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* ── Services Slider section ── */}
      <ServicesSlider />

      {/* ── Perspectives section ── */}
      <Perspectives />

      {/* ── Shared Journey section ── */}
      <SharedJourney />

      {/* ── Events section ── */}
      <Events />

      {/* ── Footer ── */}
      <Footer />
    </main>
  );
}
