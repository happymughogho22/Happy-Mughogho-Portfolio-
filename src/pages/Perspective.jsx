
import {
  ArrowRight,
  BookOpen,
  Lightbulb,
  PenLine,
  Brain
} from "lucide-react";

import "./Perspective.css";

const interests = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Ideas & Innovation",
    description:
      "Exploring ideas, asking questions and thinking about how existing problems can be approached differently."
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Learning & Knowledge",
    description:
      "Documenting lessons from learning, education, books, experiences and the pursuit of knowledge."
  },
  {
    number: "03",
    icon: Brain,
    title: "Technology & Society",
    description:
      "Reflecting on the relationship between technology, people, society, responsibility and the future."
  },
  {
    number: "04",
    icon: PenLine,
    title: "Personal Reflections",
    description:
      "Thoughts on life, leadership, faith, growth, discipline, purpose, setbacks and becoming."
  }
];

function Perspective() {
  return (
    <div className="perspective-page">

      {/* HERO */}
      <section className="perspective-hero">
        <span className="perspective-kicker">
          IDEAS · REFLECTIONS · PERSPECTIVES
        </span>

        <h1>
          The world changes
          <span> when we think differently.</span>
        </h1>

        <p>
          A space for thoughts, questions, lessons, ideas and
          perspectives on the things that matter to me and the world
          around us.
        </p>

        <a href="#thinking" className="perspective-hero-link">
          Explore my thinking <ArrowRight size={17} />
        </a>
      </section>

      {/* INTRO */}
      <section className="perspective-intro" id="thinking">
        <span className="perspective-overline">
          01 / A SPACE FOR THINKING
        </span>

        <h2>
          Not every thought is an answer.
          Sometimes it is the beginning of a better question.
        </h2>

        <p>
          I believe growth comes from remaining curious, questioning
          assumptions, listening to different perspectives and
          reflecting on our experiences. This space will gradually
          become a collection of ideas, reflections and things I am
          learning along the way.
        </p>
      </section>

      {/* AREAS OF INTEREST */}
      <section className="perspective-interests">
        <div className="perspective-section-heading">
          <span className="perspective-overline">
            02 / AREAS I THINK ABOUT
          </span>

          <h2>Questions, ideas and subjects that interest me.</h2>

          <p>
            These are some of the areas I hope to explore through
            writing, research, conversations and reflection.
          </p>
        </div>

        <div className="perspective-interest-grid">
          {interests.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="perspective-interest-card"
                key={item.number}
              >
                <span className="perspective-interest-number">
                  {item.number}
                </span>

                <Icon size={27} strokeWidth={1.5} />

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* WRITING */}
      <section className="perspective-writing">
        <span className="perspective-overline">
          03 / WRITING & REFLECTIONS
        </span>

        <h2>
          Thoughts worth exploring.
        </h2>

        <p>
          This collection will grow as I begin sharing my thoughts,
          lessons, perspectives and written work.
        </p>

        <div className="perspective-empty-state">
          <div className="perspective-empty-icon">
            <PenLine size={30} strokeWidth={1.4} />
          </div>

          <span>THE BEGINNING OF A COLLECTION</span>

          <h3>
            There is no published collection here yet.
          </h3>

          <p>
            I am making room for ideas that deserve to be written,
            explored and shared. New reflections and articles will
            find their place here as the journey progresses.
          </p>
        </div>
      </section>

      {/* RESEARCH */}
      <section className="perspective-research">
        <span className="perspective-overline">
          04 / RESEARCH & EXPLORATION
        </span>

        <h2>
          Curiosity that goes beyond the surface.
        </h2>

        <p>
          I am interested in exploring questions more deeply,
          understanding evidence, learning from research and
          connecting knowledge to real-world challenges.
        </p>

        <div className="perspective-research-topics">
          <span>Information Technology</span>
          <span>Digital Well-being</span>
          <span>Education</span>
          <span>Technology & Society</span>
          <span>Human Development</span>
          <span>Leadership</span>
        </div>

        <p className="perspective-research-note">
          Research interests are areas I intend to explore.
          This section will feature actual research, projects
          or publications when available.
        </p>
      </section>

      {/* CLOSING */}
      <section className="perspective-closing">
        <span className="perspective-overline">
          05 / A CONTINUOUS JOURNEY
        </span>

        <h2>
          Keep learning.
          Keep questioning.
          Keep becoming.
        </h2>

        <p>
          I don't believe we ever reach a point where we have
          nothing more to learn. The goal is to stay open to
          discovery, be willing to rethink what we know and
          continue growing.
        </p>
      </section>

    </div>
  );
}

export default Perspective;
