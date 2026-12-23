
import Reveal from "./components/reveal";

const WHATSAPP_LINK =
  "https://wa.me/919611346050?text=Hi%20VYROXX%2C%20I%27d%20like%20to%20discuss%20a%20project.";

const services = [
  {
    number: "01",
    title: "Brand Strategy",
    description: "Positioning, identity and creative direction.",
  },
  {
    number: "02",
    title: "Digital Experiences",
    description: "Websites and digital products that make an impression.",
  },
  {
    number: "03",
    title: "Digital Growth",
    description: "Marketing and campaigns built around business goals.",
  },
  {
    number: "04",
    title: "Technology",
    description: "SAAS, CRM, Application",
  },
];

const process = [
  ["01", "Discover", "We understand your business, audience and ambitions."],
  ["02", "Define", "We find the right strategy and creative direction."],
  ["03", "Create", "We turn ideas into meaningful digital experiences."],
  ["04", "Grow", "We refine, improve and build momentum."],
];

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}
      <header className="navbar navbar-transparent">
        <a href="#" className="logo">
          VYROXX<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </nav>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-contact"
        >
          LET&apos;S TALK <span>↗</span>
        </a>
      </header>

      {/* HERO */}
      <section className="hero hero-cinematic">
        <div className="hero-background">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/hero-market.webp"
          >
            <source src="/videos/vyroxx-hero.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="hero-overlay" />

        <div className="hero-topline">
          <span>INDEPENDENT CREATIVE GROWTH COMPANY</span>
          <span>STRATEGY · DESIGN · TECHNOLOGY</span>
        </div>

        <div className="hero-content">
          <p className="hero-eyebrow">IDEAS INTO MOMENTUM.</p>

          <h1>
            We make
            <br />
            growth <span>happen.</span>
          </h1>

          <div className="hero-bottom">
            <p></p>

            <a
              href="#work"
              className="circle-link"
              aria-label="Explore our work"
            >
              ↓
            </a>
          </div>
        </div>

        <div className="hero-image-caption">
          <span>REAL PEOPLE. REAL BUSINESSES. REAL POSSIBILITIES.</span>
          <span>01 — VYROXX</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="intro section-padding" id="about">
        <Reveal>
          <p className="section-label">01 / WHO WE ARE</p>
        </Reveal>

        <Reveal delay={120}>
          <h2>
            Behind every
            <br />
            <span>great idea</span> is
            <br />
            a bigger possibility.
          </h2>
        </Reveal>

        <Reveal delay={220}>
          <div className="intro-bottom">
            <span>MORE THAN JUST AN AGENCY.</span>
            <p>
              We are a creative growth company helping businesses build
              distinctive brands, powerful digital experiences and meaningful
              connections with their customers.
            </p>
          </div>
        </Reveal>
      </section>

      {/* BENGALURU FILM */}
      <Reveal className="film-reveal">
        <section className="film-section">
          <div className="film-content">
            <div className="film-center">
              <video
                className="film-box-video"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              >
                <source
                  src="/videos/bengaluru-auto.mp4"
                  type="video/mp4"
                />
              </video>

              <div className="film-box-overlay" />

              <div className="film-box-content">
                <span className="film-index">
                  A CITY OF POSSIBILITIES
                </span>

                <h2>
                  The city never
                  <br />
                  stops <span>moving.</span>
                </h2>

                <p>Neither should ideas.</p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 03 — FEATURED WORK */}
      <Reveal className="work-reveal">
        <section className="work-section" id="work">
          <div className="work-header">
            <span>03 / SELECTED WORK</span>
            <span>ONE PROJECT · ONE EXPERIENCE</span>
          </div>

          <div className="work-intro">
            <p className="work-eyebrow">A PROJECT BY VYROXX</p>

            <h2>
              Ideas brought
              <br />
              <span>into experience.</span>
            </h2>

            <p className="work-intro-description">
              We believe digital experiences should do more than look
              beautiful. They should make people feel, explore and take action.
            </p>
          </div>

          <a
            href="https://www.staysstation.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="work-project"
          >
            <div className="work-browser">
              <div className="work-browser-bar">
                <div className="work-browser-dots">
                  <i />
                  <i />
                  <i />
                </div>

                <span>www.staysstation.com</span>
                <span className="work-browser-open">↗</span>
              </div>

              <div className="work-preview">
                <img
                  src="/images/staysstation-desktop.png"
                  alt="StaysStation desktop website"
                  className="work-preview-image desktop-preview"
                />

                <img
                  src="/images/staysstation-mobile.png"
                  alt="StaysStation mobile website"
                  className="work-preview-image mobile-preview"
                />
              </div>
            </div>

            <div className="work-project-info">
              <div>
                <span className="work-project-number">01 / 01</span>

                <h3>
                  STAYSSTATION<span>.</span>
                </h3>

                <p>
                  A digital hospitality experience connecting travellers
                  with memorable stays across Karnataka.
                </p>
              </div>

              <div className="work-project-meta">
                <span>HOSPITALITY</span>
                <span>WEB DESIGN</span>
                <span>DEVELOPMENT</span>
                <span className="work-project-link">VISIT WEBSITE ↗</span>
              </div>
            </div>
          </a>

          <div className="work-footer">
            <span>DESIGNED &amp; DEVELOPED BY VYROXX</span>
            <span>BUILT TO CREATE AN IMPRESSION.</span>
          </div>
        </section>
      </Reveal>

      {/* SERVICES */}
      <section className="services section-padding" id="services">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="section-label">03 / WHAT WE DO</p>
              <h2>
                Built to move
                <br />
                business forward.
              </h2>
            </div>

            <p className="section-note">
              Creative thinking.
              <br />
              Practical execution.
              <br />
              Meaningful growth.
            </p>
          </div>
        </Reveal>

        <div className="services-list">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 90}>
              <div className="service-item">
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-arrow">↗</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 04 — OUR BELIEF */}
      <section className="manifesto">
        <div className="manifesto-video">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src="/videos/last.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="manifesto-overlay" />

        <Reveal>
          <div className="manifesto-content">
            <p className="section-label">04 / OUR BELIEF</p>

            <h2>
              Don&apos;t just
              <br />
              keep up.
              <br />
              <span>Move forward.</span>
            </h2>

            <p className="manifesto-caption">
              The future belongs to businesses willing to create it.
            </p>
          </div>
        </Reveal>

        <div className="manifesto-bottom">
          <span>THINK BEYOND TODAY.</span>
          <span>VYROXX © 2026</span>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process section-padding">
        <Reveal>
          <p className="section-label">05 / HOW WE WORK</p>

          <div className="section-heading">
            <h2>
              From thought
              <br />
              to impact.
            </h2>

            <p className="section-note">
              A considered process.
              <br />
              A clear direction.
              <br />
              Work that matters.
            </p>
          </div>
        </Reveal>

        <div className="process-grid">
          {process.map(([number, title, description], index) => (
            <Reveal key={number} delay={index * 100}>
              <div className="process-card">
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section-padding" id="contact">
        <Reveal>
          <p className="section-label">06 / START SOMETHING</p>

          <h2>
            Have an idea?
            <br />
            <span>Let&apos;s make it happen.</span>
          </h2>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-button"
          >
            Start a conversation <span>↗</span>
          </a>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#" className="logo">
          VYROXX<span>.</span>
        </a>

        <p>CREATIVE THINKING. DIGITAL IMPACT.</p>

        <div className="footer-links">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <span className="copyright">
          © 2026 VYROXX. ALL RIGHTS RESERVED.
        </span>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Contact VYROXX on WhatsApp"
      >
        <span>LET&apos;S TALK</span>
        <span className="whatsapp-arrow">↗</span>
      </a>
    </main>
  );
}
