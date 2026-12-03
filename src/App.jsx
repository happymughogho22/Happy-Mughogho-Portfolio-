
import { useState, useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Menu,
  X,
  Mail,
  Phone,
  MessageCircle,
} from "lucide-react";

import "./App.css";
import "./Credentials.css";

import Speaking from "./pages/Speaking";
import Projects from "./pages/Projects";
import Perspective from "./pages/Perspective";
import Initiatives from "./pages/Initiatives";
import Experience from "./pages/Experience";
import About from "./pages/About";
import DigitalWellbeing from "./pages/DigitalWellbeing";

const navigation = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Work", href: "/#work" },
  { label: "Digital Well-being", href: "/digital-wellbeing" },
  { label: "Initiatives", href: "/initiatives" },
  { label: "Perspective", href: "/perspective" },
  { label: "Speaking", href: "/speaking" },
  { label: "Contact", href: "/#contact" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Handle navigation to homepage sections from any page
  useEffect(() => {
    if (!location.hash) return;

    const sectionId = location.hash.substring(1);

    const timer = setTimeout(() => {
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  // Close mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <div className="website">

      {/* NAVIGATION */}
      <header className="navbar">
        <Link to="/" className="brand">
          <span className="brand-mark">HM</span>
          <span className="brand-name">HAPPY MUGHOGHO</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/#contact"
          className="nav-contact"
          onClick={() => setMenuOpen(false)}
        >
          Let's connect <ArrowRight size={15} />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* PAGE ROUTES */}
      <Routes>

        <Route path="/perspective" element={<Perspective />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/initiatives" element={<Initiatives />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/about" element={<About />} />
        <Route path="/speaking" element={<Speaking />} />

        <Route
          path="/digital-wellbeing"
          element={<DigitalWellbeing />}
        />

        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <main>

              {/* HERO */}
              <section className="hero">
                <div className="hero-content">

                  <div className="eyebrow">
                    <span className="eyebrow-line"></span>
                    A PERSONAL SPACE · MALAWI
                  </div>

                  <h1>
                    Building with purpose.
                    <br />
                    <span>Living with conviction.</span>
                    <br />
                    Creating impact.
                  </h1>

                  <p className="hero-description">
                    I am Happy Mughogho. A technologist, educator, leader,
                    entrepreneur and a person constantly learning, growing
                    and discovering what is possible.
                  </p>

                  <div className="hero-actions">
                    <a href="#about" className="button-primary">
                      Discover my story <ArrowRight size={17} />
                    </a>

                    <a href="#work" className="button-secondary">
                      Explore my work
                    </a>
                  </div>

                  <div className="hero-bottom">
                    <span>TECHNOLOGY · EDUCATION · PURPOSE</span>

                    <a href="#about" className="scroll-link">
                      SCROLL TO EXPLORE <ArrowDown size={14} />
                    </a>
                  </div>

                </div>

                <div className="hero-visual">
                  <div className="portrait-frame">

                    <div className="portrait-placeholder">
                      <img
                        src="/images/happy.jpeg"
                        alt="Happy Mughogho"
                        className="hero-portrait"
                      />
                    </div>

                    <div className="portrait-label">
                      <span className="gold-dot"></span>
                      A JOURNEY STILL UNFOLDING
                    </div>

                  </div>

                  <div className="hero-decoration">
                    <span>01</span>
                    <div></div>
                    <span>2026 — ∞</span>
                  </div>
                </div>
              </section>

              {/* INTRODUCTION */}
              <section className="intro-section" id="about">

                <div className="section-label">
                  <span>01 / WHO I AM</span>
                </div>

                <div className="intro-content">

                  <h2>
                    I have never wanted to be defined by{" "}
                    <span>only one thing.</span>
                  </h2>

                  <div className="intro-text">

                    <p>
                      My journey is one of curiosity, conviction, ambition
                      and continuous becoming. I find purpose in learning,
                      building, leading, teaching and creating things that matter.
                    </p>

                    <p>
                      From technology and education to entrepreneurship,
                      leadership and personal development, I am exploring
                      different ways to contribute to the world around me.
                    </p>

                    <a href="#work" className="text-link">
                      Get to know what I do <ArrowRight size={16} />
                    </a>

                  </div>
                </div>
              </section>

              {/* WORK AREAS */}
              <section className="work-section" id="work">

                <div className="section-label section-label-light">
                  <span>02 / WHAT I DO</span>
                </div>

                <div className="work-heading">

                  <h2>
                    Different pursuits.
                    <br />
                    One purpose.
                  </h2>

                  <p>
                    My interests and work extend across different fields,
                    but they share one underlying desire: to grow, to create
                    and to make a meaningful contribution.
                  </p>

                </div>

                <div className="work-list">

                  <article className="work-item">
                    <span className="work-number">01</span>
                    <div>
                      <h3>Technology</h3>
                      <p>
                        Software, systems, digital solutions and exploring
                        how technology can solve real-world problems.
                      </p>
                    </div>
                    <ArrowRight className="work-arrow" />
                  </article>

                  <article className="work-item">
                    <span className="work-number">02</span>
                    <div>
                      <h3>Education</h3>
                      <p>
                        Teaching, mentoring, learning and helping others
                        develop knowledge, skills and confidence.
                      </p>
                    </div>
                    <ArrowRight className="work-arrow" />
                  </article>

                  <article className="work-item">
                    <span className="work-number">03</span>
                    <div>
                      <h3>Leadership</h3>
                      <p>
                        Serving people, building teams, taking responsibility
                        and turning ideas into action.
                      </p>
                    </div>
                    <ArrowRight className="work-arrow" />
                  </article>

                  <article className="work-item">
                    <span className="work-number">04</span>
                    <div>
                      <h3>Entrepreneurship</h3>
                      <p>
                        Building ventures, exploring opportunities and creating
                        solutions with sustainable value.
                      </p>
                    </div>
                    <ArrowRight className="work-arrow" />
                  </article>

                  <article className="work-item">
                    <span className="work-number">05</span>
                    <div>
                      <h3>Digital Well-being</h3>
                      <p>
                        Exploring the relationship between people and technology,
                        promoting healthier digital habits, intentional technology
                        use, digital literacy and responsible digital experiences.
                      </p>
                    </div>
                    <ArrowRight className="work-arrow" />
                  </article>

                  <article className="work-item">
                    <span className="work-number">06</span>
                    <div>
                      <h3>Purpose & Impact</h3>
                      <p>
                        Personal growth, service, meaningful conversations
                        and initiatives that positively influence lives.
                      </p>
                    </div>
                    <ArrowRight className="work-arrow" />
                  </article>

                  <article className="work-item">
                    <span className="work-number">07</span>
                    <div>
                      <h3>Ideas & Voice</h3>
                      <p>
                        Writing, research, reflections, public speaking
                        and sharing ideas worth exploring.
                      </p>
                    </div>
                    <ArrowRight className="work-arrow" />
                  </article>

                </div>
              </section>

              {/* ACHIEVEMENTS & CREDENTIALS */}
              <section className="credentials-section" id="credentials">

                <div className="section-label">
                  <span>03 / ACHIEVEMENTS & CREDENTIALS</span>
                </div>

                <div className="credentials-heading">

                  <div>
                    <span className="credentials-overline">
                      LEARNING · LEADERSHIP · PROFESSIONAL DEVELOPMENT
                    </span>

                    <h2>
                      The experiences that
                      <span> shape my journey.</span>
                    </h2>
                  </div>

                  <p>
                    Every qualification, leadership responsibility and learning
                    experience represents another step in my development.
                    These are some of the foundations behind the work I do
                    and the person I am becoming.
                  </p>

                </div>

                <div className="credentials-grid">

                  {/* EDUCATION */}
                  <article className="credential-card credential-education">

                    <span className="credential-number">
                      01 / EDUCATION
                    </span>

                    <h3>
                      Bachelor of Science in Information Technology
                    </h3>

                    <p className="credential-institution">
                      Malawi University of Business and Applied Sciences (MUBAS)
                    </p>

                    <p>
                      Completed academic studies in Information Technology.
                      Awaiting graduation.
                    </p>

                    <span className="credential-status">
                      ACADEMIC STUDIES COMPLETED
                    </span>

                  </article>

                  {/* DIGITAL LITERACY ADVOCATE */}
                  <article className="credential-card credential-advocacy">

                    <span className="credential-number">
                      02 / DIGITAL TRANSFORMATION
                    </span>

                    <h3>Digital Literacy Advocate</h3>

                    <p className="credential-institution">
                      UNDP Inclusive Digital Transformation Programme · 2024
                    </p>

                    <p>
                      Completed the programme as a Digital Literacy Advocate,
                      supporting the broader goal of inclusive digital
                      transformation and promoting digital literacy within
                      communities.
                    </p>

                    <div className="advocacy-image">

                      <img
                        src="/images/undp.jpg"
                        alt="Digital Literacy Advocate engaging learners"
                        loading="lazy"
                      />

                      <span>
                        Digital literacy awareness and community engagement
                      </span>

                    </div>

                    <span className="credential-status">
                      PROGRAMME CREDENTIAL
                    </span>

                  </article>

                  {/* DIGITAL LITERACY CERTIFICATE */}
                  <article className="credential-card">

                    <span className="credential-number">
                      03 / CERTIFICATION
                    </span>

                    <h3>Digital Literacy Certificate</h3>

                    <p>
                      A foundation in digital knowledge, skills and the
                      confident use of digital technologies.
                    </p>

                    <span className="credential-status">
                      CERTIFICATE
                    </span>

                  </article>

                  {/* DIGITAL WELLBEING CERTIFICATE */}
                  <article className="credential-card">

                    <span className="credential-number">
                      04 / CERTIFICATION
                    </span>

                    <h3>Digital Well-being Certificate</h3>

                    <p>
                      Complementing my interest in the relationship between
                      people, technology and healthier digital experiences.
                    </p>

                    <span className="credential-status">
                      CERTIFICATE
                    </span>

                  </article>

                </div>

                {/* LEADERSHIP */}
                <div className="credentials-leadership">

                  <div className="credentials-leadership-heading">

                    <span className="credentials-overline">
                      LEADERSHIP & SERVICE
                    </span>

                    <h3>Leadership is also about responsibility.</h3>

                    <p>
                      My leadership journey has involved serving communities,
                      representing people, supporting teams and taking
                      responsibility in different institutions.
                    </p>

                  </div>

                  <div className="leadership-list">

                    <div className="leadership-item">
                      <span>01</span>
                      <div>
                        <h4>President</h4>
                        <p>MUBAS Computing / Computer Science Society</p>
                      </div>
                    </div>

                    <div className="leadership-item">
                      <span>02</span>
                      <div>
                        <h4>President</h4>
                        <p>QS Impact MUBAS Council</p>
                      </div>
                    </div>

                    <div className="leadership-item">
                      <span>03</span>
                      <div>
                        <h4>Prayer Director</h4>
                        <p>MUBAS UCC Protocol</p>
                      </div>
                    </div>

                    <div className="leadership-item">
                      <span>04</span>
                      <div>
                        <h4>Chairperson</h4>
                        <p>Chankhomi CDSS Alumni Community</p>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="credentials-footer">
                  <span>
                    CONTINUOUS LEARNING. PURPOSEFUL LEADERSHIP.
                  </span>
                  <span>THE JOURNEY CONTINUES.</span>
                </div>

              </section>

              {/* DIGITAL WELL-BEING */}
              <section className="digital-section" id="digital-wellbeing">

                <div className="section-label">
                  <span>04 / DIGITAL WELL-BEING</span>
                </div>

                <div className="digital-content">

                  <div className="digital-heading">

                    <span className="digital-overline">
                      THE HUMAN SIDE OF TECHNOLOGY
                    </span>

                    <h2>
                      Technology should
                      <br />
                      <span>serve humanity,</span>
                      <br />
                      not overwhelm it.
                    </h2>

                    <p>
                      My interest in digital well-being comes from a belief
                      that technology should improve our lives without taking
                      away our ability to live them intentionally.
                    </p>

                  </div>

                  <div className="digital-details">

                    <div className="digital-statement">
                      <span>01</span>
                      <div>
                        <h3>Understanding our digital lives</h3>
                        <p>
                          Exploring how screen time, social media, notifications
                          and digital habits influence our attention, behaviour
                          and everyday experiences.
                        </p>
                      </div>
                    </div>

                    <div className="digital-statement">
                      <span>02</span>
                      <div>
                        <h3>Promoting intentional technology use</h3>
                        <p>
                          Encouraging healthier relationships with digital
                          devices, responsible technology use and more
                          productive digital environments.
                        </p>
                      </div>
                    </div>

                    <div className="digital-statement">
                      <span>03</span>
                      <div>
                        <h3>Advocacy, learning and education</h3>
                        <p>
                          Using digital literacy, awareness and education
                          to help individuals and communities navigate
                          the digital world more confidently.
                        </p>
                      </div>
                    </div>

                    <div className="digital-statement">
                      <span>04</span>
                      <div>
                        <h3>Research and public engagement</h3>
                        <p>
                          Developing knowledge, sharing insights and creating
                          conversations about the human impact of technology
                          in education, workplaces and society.
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="digital-footer">
                  <span>BE MINDFUL. BE INTENTIONAL. BE HUMAN.</span>
                  <span>DIGITAL WELL-BEING</span>
                </div>

              </section>

              {/* INITIATIVES */}
              <section className="initiatives-section" id="initiatives">

                <div className="section-label">
                  <span>05 / WHAT I AM BUILDING</span>
                </div>

                <h2 className="initiatives-heading">
                  Ideas become meaningful
                  <br />
                  <span>when we bring them to life.</span>
                </h2>

                <div className="initiative-grid">

                  <article className="initiative-card winlife">

                    <div className="initiative-top">
                      <span>01 — SOCIAL IMPACT</span>
                      <span className="initiative-status">
                        IN DEVELOPMENT
                      </span>
                    </div>

                    <h3>
                      WinLife<br />Foundation
                    </h3>

                    <p>
                      Every scar carries a lesson. Every voice deserves
                      to be heard. A platform for stories, life lessons,
                      personal growth and meaningful impact.
                    </p>

                    <a href="#contact" className="initiative-link">
                      Explore the initiative <ArrowRight size={16} />
                    </a>

                  </article>

                  <article className="initiative-card pentateq">

                    <div className="initiative-top">
                      <span>02 — TECHNOLOGY & BUSINESS</span>
                      <span className="initiative-status">
                        IN DEVELOPMENT
                      </span>
                    </div>

                    <h3>PentateQ</h3>

                    <p>
                      An entrepreneurial vision centred on technology,
                      innovation, digital solutions and building meaningful
                      value through creativity and execution.
                    </p>

                    <a href="#contact" className="initiative-link">
                      Explore the venture <ArrowRight size={16} />
                    </a>

                  </article>

                </div>
              </section>

              {/* PERSPECTIVE */}
              <section className="perspective-section" id="perspective">

                <div className="section-label section-label-light">
                  <span>06 / MY PERSPECTIVE</span>
                </div>

                <div className="perspective-content">

                  <span className="quote-mark">“</span>

                  <blockquote>
                    I want to build a life that is not measured only by what
                    I achieve, but also by the lives I touch, the ideas I bring
                    to life and the difference I leave behind.
                  </blockquote>

                  <div className="quote-author">
                    <span></span> HAPPY MUGHOGHO
                  </div>

                </div>
              </section>

              {/* VISION */}
              <section className="vision-section">

                <div className="section-label">
                  <span>07 / THE JOURNEY AHEAD</span>
                </div>

                <div className="vision-content">

                  <h2>
                    I am not just documenting who I am.
                    <span>
                      {" "}I am documenting who I am becoming.
                    </span>
                  </h2>

                  <p>
                    This space will evolve with me — my experiences, projects,
                    ideas, failures, lessons, ambitions and the things I am
                    still dreaming about.
                  </p>

                </div>

                <div className="vision-bottom">
                  <span>THE STORY IS STILL BEING WRITTEN.</span>
                  <span>2026 AND BEYOND</span>
                </div>

              </section>

              {/* CONTACT */}
              <section className="contact-section" id="contact">

                <div className="section-label section-label-light">
                  <span>08 / LET'S CONNECT</span>
                </div>

                <h2>
                  Every meaningful journey
                  <br />
                  <span>begins with a conversation.</span>
                </h2>

                <p>
                  For opportunities, collaborations, conversations, ideas
                  or simply connecting — I would be glad to hear from you.
                </p>

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=happymughogho22@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-button"
                >
                  Send me an email <Mail size={17} />
                </a>

                <div className="contact-details">

                  <div className="contact-detail">
                    <span>EMAIL</span>
                    <a href="mailto:happymughogho22@gmail.com">
                      happymughogho22@gmail.com
                    </a>
                  </div>

                  <div className="contact-detail">
                    <span>PHONE / WHATSAPP</span>
                    <a href="tel:+265880410093">
                      0880410093
                    </a>
                    <a
                      href="https://wa.me/265880410093"
                      target="_blank"
                      rel="noreferrer"
                    >
                      WhatsApp
                    </a>
                  </div>

                  <div className="contact-detail">
                    <span>ALTERNATIVE PHONE</span>
                    <a href="tel:+265996358506">
                      0996358506
                    </a>
                    <a
                      href="https://wa.me/265996358506"
                      target="_blank"
                      rel="noreferrer"
                    >
                      WhatsApp
                    </a>
                  </div>

                </div>

              </section>

            </main>
          }
        />

      </Routes>

      {/* SHARED FOOTER - VISIBLE ON ALL PAGES */}
      <footer className="footer">

        <div className="footer-main">

          <Link to="/" className="footer-brand">
            HM.
          </Link>

          <div className="footer-contact">
            <span className="footer-heading">LET'S CONNECT</span>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=happymughogho22@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-button"
            >
              Send me an email <Mail size={17} />
            </a>

            <a href="tel:+265880410093">
              <Phone size={15} />
              0880410093
            </a>

            <a href="tel:+265996358506">
              <Phone size={15} />
              0996358506
            </a>
          </div>

          <div className="footer-socials">
            <span className="footer-heading">GET IN TOUCH</span>

            <a
              href="https://wa.me/265880410093"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle size={17} />
              WhatsApp
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=happymughogho22@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Mail size={17} />
              Send me an email
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            © {new Date().getFullYear()} Happy Mughogho. All rights reserved.
          </span>

          <span className="footer-tagline">
            A journey still unfolding.
          </span>
        </div>

      </footer>

    </div>
  );
}

export default App;
