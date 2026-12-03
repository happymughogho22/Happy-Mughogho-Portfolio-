
import {
  ArrowUpRight,
  Mic2,
  Lightbulb,
  Users,
  BookOpen,
  MessageCircle,
} from "lucide-react";

import "./Speaking.css";

const interests = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Technology & Innovation",
    description:
      "Exploring technology, digital transformation, innovation and how digital solutions can address practical challenges.",
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Digital Well-being",
    description:
      "Encouraging intentional technology use, digital awareness and healthier relationships between people and technology.",
  },
  {
    number: "03",
    icon: Users,
    title: "Leadership & Personal Growth",
    description:
      "Sharing perspectives on leadership, responsibility, resilience, personal development and purposeful living.",
  },
  {
    number: "04",
    icon: MessageCircle,
    title: "Education & Youth Development",
    description:
      "Exploring education, digital literacy, mentorship and opportunities for young people to develop their potential.",
  },
];

const engagements = [
  "Conferences and panel discussions",
  "Corporate and institutional events",
  "Workshops and knowledge-sharing sessions",
  "Youth leadership and development programmes",
  "Digital literacy and digital well-being initiatives",
  "Research presentations and academic discussions",
];

function Speaking() {
  return (
    <main className="speaking-page">
      <section className="speaking-hero">
        <span className="speaking-kicker">
          IDEAS · CONVERSATIONS · ENGAGEMENT
        </span>

        <h1>
          Ideas are powerful.
          <span> Conversations move them forward.</span>
        </h1>

        <p>
          I am interested in sharing ideas, exchanging perspectives
          and contributing to conversations that inspire learning,
          thoughtful action and meaningful change.
        </p>

        <a href="#speaking-interests" className="speaking-hero-link">
          Explore my interests <ArrowUpRight size={17} />
        </a>

        <div className="speaking-hero-bottom">
          <span>PUBLIC SPEAKING · RESEARCH · KNOWLEDGE SHARING</span>
          <span>AN EVOLVING JOURNEY</span>
        </div>
      </section>

      <section className="speaking-intro" id="speaking-interests">
        <span className="speaking-overline">01 / AREAS OF INTEREST</span>

        <h2>
          Subjects I care about.
          <span> Conversations I want to contribute to.</span>
        </h2>

        <p>
          My interests reflect the different areas I continue to
          explore through learning, experience, research and personal
          development.
        </p>

        <div className="speaking-interest-grid">
          {interests.map((item) => {
            const Icon = item.icon;

            return (
              <article className="speaking-interest-card" key={item.number}>
                <div className="speaking-card-top">
                  <span>{item.number}</span>
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="speaking-philosophy">
        <span className="speaking-overline">02 / MY PERSPECTIVE</span>

        <div className="speaking-philosophy-content">
          <Mic2 size={32} strokeWidth={1.3} />

          <blockquote>
            I believe a meaningful conversation does more than
            communicate information. It challenges perspectives,
            opens possibilities and encourages people to think
            differently.
          </blockquote>

          <span>THE POWER OF SHARING IDEAS</span>
        </div>
      </section>

      <section className="speaking-opportunities">
        <span className="speaking-overline">03 / ENGAGEMENT OPPORTUNITIES</span>

        <h2>
          Spaces where ideas can be shared.
        </h2>

        <p>
          I welcome opportunities to learn, contribute and engage
          with individuals and organisations working across areas
          that align with my interests.
        </p>

        <div className="speaking-engagement-list">
          {engagements.map((item, index) => (
            <div className="speaking-engagement-item" key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
              <ArrowUpRight size={17} />
            </div>
          ))}
        </div>
      </section>

      <section className="speaking-note">
        <span className="speaking-overline">04 / THE JOURNEY</span>

        <h2>
          A voice developed through learning, experience and service.
        </h2>

        <p>
          Public speaking, research and knowledge sharing are areas
          I intend to develop further. This page will grow as I take
          part in engagements, contribute to discussions and share
          more of my work.
        </p>
      </section>

      <section className="speaking-contact">
        <span className="speaking-overline">05 / LET'S CONNECT</span>

        <h2>
          Have a conversation worth having?
        </h2>

        <p>
          I am open to speaking invitations, collaborative discussions,
          workshops and opportunities to share knowledge.
        </p>

        <a href="/#contact">
          Get in touch <ArrowUpRight size={17} />
        </a>
      </section>
    </main>
  );
}

export default Speaking;
