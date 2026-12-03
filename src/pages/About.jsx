
import {
  ArrowRight,
  GraduationCap,
  Code2,
  Users,
  Lightbulb,
  BookOpen
} from "lucide-react";

import "./About.css";

const dimensions = [
  {
    number: "01",
    icon: Code2,
    title: "Technology",
    description:
      "My background in Information Technology has developed my interest in software development, digital solutions, data and the role technology can play in solving real-world problems."
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Education",
    description:
      "Teaching has strengthened my belief in the power of knowledge, mentorship and creating opportunities for people to discover their potential."
  },
  {
    number: "03",
    icon: Users,
    title: "Leadership",
    description:
      "Through student leadership, institutional responsibilities and community involvement, I have continued to learn about responsibility, service and working with people."
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Entrepreneurship",
    description:
      "I am interested in turning ideas into meaningful initiatives, building solutions and creating opportunities through innovation and purposeful work."
  }
];

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <span className="about-kicker">
          THE PERSON BEHIND THE WORK
        </span>

        <h1>
          A story of curiosity,
          <span> purpose and becoming.</span>
        </h1>

        <p>
          I am Happy Mughogho. My journey brings together technology,
          education, leadership, entrepreneurship and a continuous
          desire to learn, contribute and make a difference.
        </p>

        <a href="#my-story" className="about-button">
          Read my story <ArrowRight size={17} />
        </a>
      </section>

      <section className="about-story" id="my-story">
        <div className="about-story-heading">
          <span className="about-overline">01 / MY STORY</span>
          <h2>More than a professional title.</h2>
        </div>

        <div className="about-story-content">
          <p>
            I see life as a continuous journey of learning,
            discovery and becoming. I am interested in more than
            simply acquiring qualifications or occupying positions.
            I want to understand problems, develop ideas, work with
            people and contribute to things that have lasting value.
          </p>

          <p>
            My experiences across technology, education and leadership
            have shaped the way I see opportunities and challenges.
            Each environment has taught me something about people,
            responsibility, creativity and the importance of purpose.
          </p>

          <p>
            I am still learning, exploring new possibilities and
            building towards a future in which my knowledge, ideas
            and work can contribute meaningfully to society.
          </p>
        </div>
      </section>

      <section className="about-education">
        <div className="about-education-icon">
          <GraduationCap size={34} />
        </div>

        <div>
          <span className="about-overline">02 / EDUCATION</span>
          <h2>A foundation in Information Technology.</h2>

          <h3>
            Bachelor of Science in Information Technology
          </h3>

          <p>
            Malawi University of Business and Applied Sciences (MUBAS)
          </p>

          <p className="about-muted">
            I have completed my studies and am awaiting graduation.
            My academic journey has provided a foundation in
            computing, problem-solving and the development of
            technology-based solutions.
          </p>
        </div>
      </section>

      <section className="about-credentials">
        <div className="about-section-heading">
          <span className="about-overline">
            03 / PROFESSIONAL DEVELOPMENT
          </span>
          <h2>Learning, recognition and growth.</h2>
          <p>
            My commitment to continuous learning is reflected
            in the programmes and certifications I have pursued.
          </p>
        </div>

        <div className="about-credentials-grid">
          <article className="about-credential-card">
            <span>UNDP PROGRAMME</span>
            <h3>Digital Literacy Advocate</h3>
            <p>
              Inclusive Digital Transformation Programme
            </p>
            <small>2024</small>
          </article>

          <article className="about-credential-card">
            <span>CERTIFICATION</span>
            <h3>Digital Literacy</h3>
            <p>
              Certificate in Digital Literacy
            </p>
          </article>

          <article className="about-credential-card">
            <span>CERTIFICATION</span>
            <h3>Digital Wellbeing</h3>
            <p>
              Certificate in Digital Wellbeing
            </p>
          </article>
        </div>
      </section>

      <section className="about-dimensions">
        <div className="about-section-heading">
          <span className="about-overline">03 / WHAT SHAPES ME</span>
          <h2>Different interests. One sense of purpose.</h2>
          <p>
            These are important dimensions of my journey and the
            areas in which I continue to learn and contribute.
          </p>
        </div>

        <div className="about-dimensions-grid">
          {dimensions.map((item) => {
            const Icon = item.icon;

            return (
              <article className="about-dimension-card" key={item.number}>
                <span className="about-number">{item.number}</span>
                <Icon size={26} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="about-principles">
        <span className="about-overline">04 / WHAT I BELIEVE</span>

        <h2>
          Success should mean more than personal achievement.
        </h2>

        <p>
          I believe knowledge carries responsibility, leadership
          should be expressed through service, and ideas become
          meaningful when they translate into action.
        </p>

        <p>
          I want to build a life that reflects purpose, integrity,
          continuous growth and a genuine contribution to the lives
          of others.
        </p>
      </section>

      <section className="about-closing">
        <span className="about-overline">05 / THE JOURNEY CONTINUES</span>
        <h2>I am still becoming.</h2>

        <p>
          This website is a record of my experiences, interests,
          ideas and the work I hope to bring into the world.
        </p>

        <a href="/#work">
          Explore what I do <ArrowRight size={17} />
        </a>
      </section>

    </div>
  );
}

export default About;
