
import {
  ArrowRight,
  BookOpen,
  Mic,
  Users,
  Lightbulb,
  FileText,
  Heart
} from "lucide-react";

import "./DigitalWellbeing.css";

const areas = [
  {
    number: "01",
    icon: BookOpen,
    title: "Learning & Development",
    description:
      "My ongoing exploration of digital well-being, digital literacy, responsible technology use and the relationship between people and technology."
  },
  {
    number: "02",
    icon: Users,
    title: "Training & Workshops",
    description:
      "A space for documenting future training sessions, workshops and educational activities that promote healthier and more responsible digital habits."
  },
  {
    number: "03",
    icon: Mic,
    title: "Speaking & Engagements",
    description:
      "A record of future speaking engagements, presentations, conferences and conversations on digital well-being and technology's impact on society."
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Projects & Advocacy",
    description:
      "Future initiatives and advocacy activities focused on digital awareness, digital inclusion and responsible technology adoption."
  },
  {
    number: "05",
    icon: FileText,
    title: "Research & Publications",
    description:
      "A growing collection of research, articles, reflections and ideas exploring the human side of technology."
  },
  {
    number: "06",
    icon: Heart,
    title: "Impact & Contributions",
    description:
      "A place to document meaningful contributions, lessons learned and outcomes as this journey develops."
  }
];

function DigitalWellbeing() {
  return (
    <div className="digital-page">
      <section className="digital-hero">
        <span className="digital-kicker">
          A PROFESSIONAL INTEREST & DEVELOPING JOURNEY
        </span>

        <h1>
          Technology should serve humanity,
          <span> not overwhelm it.</span>
        </h1>

        <p>
          Exploring how we interact with technology, how digital
          environments shape our lives, and how we can build healthier,
          more intentional and responsible digital experiences.
        </p>

        <a href="#digital-journey" className="digital-button">
          Explore my journey <ArrowRight size={17} />
        </a>
      </section>

      <section className="digital-introduction" id="digital-journey">
        <div>
          <span className="digital-overline">01 / MY PERSPECTIVE</span>
          <h2>Beyond using technology. Understanding its impact.</h2>
        </div>

        <div className="digital-intro-copy">
          <p>
            My interest in digital well-being comes from a belief
            that technology should improve human life, not simply
            occupy our attention.
          </p>

          <p>
            As a technologist and educator, I am interested in
            understanding how digital habits, online environments
            and technology use influence learning, behaviour,
            productivity and everyday life.
          </p>

          <p>
            This is an evolving journey of learning, exploration,
            advocacy and meaningful contribution.
          </p>
        </div>
      </section>

      <section className="digital-areas">
        <div className="digital-section-heading">
          <span className="digital-overline">02 / AREAS OF FOCUS</span>
          <h2>Where this journey will take shape.</h2>
          <p>
            These are the areas through which I intend to develop,
            contribute and share knowledge.
          </p>
        </div>

        <div className="digital-grid">
          {areas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="digital-card" key={area.number}>
                <span className="digital-number">{area.number}</span>
                <Icon size={25} strokeWidth={1.5} />
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="digital-foundation">
        <span className="digital-overline">03 / MY FOUNDATION</span>
        <h2>Learning before leading. Growing through contribution.</h2>
        <p>
          My background in Information Technology, education and
          digital literacy provides a foundation for my continued
          exploration of digital well-being.
        </p>

        <div className="digital-foundation-note">
          This page will continue to develop as I gain knowledge,
          participate in professional engagements and contribute
          to digital well-being initiatives.
        </div>
      </section>
    </div>
  );
}

export default DigitalWellbeing;
