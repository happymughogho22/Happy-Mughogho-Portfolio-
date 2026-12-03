
import { ArrowRight, Lightbulb, Heart } from "lucide-react";
import "./Initiatives.css";

const initiatives = [
  {
    number: "01",
    name: "PentateQ",
    type: "TECHNOLOGY & ENTREPRENEURSHIP",
    icon: Lightbulb,
    description:
      "A technology venture through which I explore ideas, innovation and the possibilities of using technology to solve problems and create value.",
    vision:
      "Building ideas into practical technological solutions.",
    link: "https://pentateqco.com",
    linkText: "Explore PentateQ",
    theme: "venture-tech",
  },
  {
    number: "02",
    name: "WinLife Foundation",
    type: "STORIES, GROWTH & HUMAN DEVELOPMENT",
    icon: Heart,
    description:
      "A platform rooted in life experiences, lessons, recovery and the belief that people's stories can inspire hope, growth and meaningful change.",
    vision:
      "Every scar carries a lesson. Every voice deserves to be heard.",
    link: null,
    linkText: "An initiative in development",
    theme: "venture-life",
  },
];

function Initiatives() {
  return (
    <div className="initiatives-page">
      <section className="initiatives-hero">
        <span className="initiatives-kicker">
          INITIATIVES · VENTURES · IDEAS
        </span>

        <h1>
          Ideas are only the beginning.
          <span> What we build matters.</span>
        </h1>

        <p>
          Beyond my professional journey, I am interested in building
          initiatives that create value, inspire people and contribute
          to something greater than myself.
        </p>

        <a href="#ventures" className="initiatives-hero-link">
          Discover my initiatives <ArrowRight size={17} />
        </a>
      </section>

      <section className="initiatives-intro" id="ventures">
        <span className="initiatives-overline">
          01 / WHAT I AM BUILDING
        </span>

        <h2>
          Different ideas. A shared desire to make a difference.
        </h2>

        <p>
          My interests extend beyond one career path. I believe in
          entrepreneurship, technology, human development and the
          power of ideas to create opportunities. These initiatives
          represent some of the things I am building and nurturing.
        </p>
      </section>

      <section className="ventures-section">
        {initiatives.map((item) => {
          const Icon = item.icon;

          return (
            <article
              className={`venture-card ${item.theme}`}
              key={item.name}
            >
              <div className="venture-top">
                <span className="venture-number">
                  {item.number}
                </span>

                <span className="venture-type">
                  {item.type}
                </span>
              </div>

              <div className="venture-icon">
                <Icon size={30} strokeWidth={1.5} />
              </div>

              <h2>{item.name}</h2>

              <p className="venture-description">
                {item.description}
              </p>

              <div className="venture-vision">
                <span>THE IDEA</span>
                <p>{item.vision}</p>
              </div>

              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="venture-link"
                >
                  {item.linkText} <ArrowRight size={16} />
                </a>
              ) : (
                <span className="venture-status">
                  {item.linkText}
                </span>
              )}
            </article>
          );
        })}
      </section>

      <section className="initiatives-belief">
        <span className="initiatives-overline">
          02 / THE BIGGER PICTURE
        </span>

        <h2>
          I don't want to simply have ideas.
          I want to give them life.
        </h2>

        <p>
          Some ideas begin as a dream. Others begin with a problem,
          a personal experience or a question that refuses to go
          away. I believe the journey of building is just as important
          as the destination.
        </p>
      </section>

      <section className="initiatives-closing">
        <span className="initiatives-overline">
          03 / WHAT'S NEXT
        </span>

        <h2>There is more to come.</h2>

        <p>
          These initiatives are part of a bigger journey. I remain
          open to new ideas, partnerships, collaborations and
          opportunities to build meaningful things.
        </p>
      </section>
    </div>
  );
}

export default Initiatives;
