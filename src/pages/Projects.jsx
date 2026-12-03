
import {
  ArrowUpRight,
  Code2,
  Layers,
  Database,
} from "lucide-react";

import "./Projects.css";

// ==========================================
// PROJECT PORTFOLIO
// ==========================================

const completedProjects = [
  {
    number: "01",

    title: "Smart Child Health & Weight Monitoring System",

    category: "HEALTH TECHNOLOGY · WEB APPLICATION",

    status: "LIVE · UNDER DEVELOPMENT",

    description:
      "A web-based child health and growth monitoring platform designed to manage children's health records, track weight and height measurements over time, assess growth patterns and present useful information through visual charts and reports. The system explores how digital technology can support child health monitoring and the early identification of possible growth concerns.",

    problem:
      "Monitoring child growth requires consistent measurements, reliable records and a way to understand changes over time. When information is scattered or difficult to interpret, following a child's growth progress can become challenging.",

    solution:
      "The system provides a centralised platform for registering children, recording health measurements, assessing growth using reference data, viewing growth charts and generating reports. It is designed to make growth information easier to manage, review and communicate.",

    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
    ],

    demo: "https://smartchildhealthsystem.alwaysdata.net",
  },

  {
    number: "02",

    title: "Chankhomi CDSS Alumni Community Website",

    category: "EDUCATION · COMMUNITY PLATFORM",

    status: "COMPLETED · LIVE",

    description:
      "A web-based alumni community platform developed to connect former students of Chankhomi Community Day Secondary School. It provides a digital space where alumni can register, access their accounts, build profiles and discover other registered members.",

    problem:
      "Alumni communities need an organised way to maintain connections, manage membership information and help former students find and interact with one another.",

    solution:
      "The platform provides member registration and account access, an alumni directory with member photographs and profiles, and privacy-conscious contact visibility settings. It helps former students remain connected through a centralised digital community.",

    technologies: [
      "React",
      "JavaScript",
      "Supabase",
      "CSS",
      "Vercel",
    ],

    demo: "https://chankhomi-alumni.vercel.app/",
  },
];


// ==========================================
// TECHNICAL INTERESTS
// ==========================================

const areas = [
  {
    icon: Code2,

    title: "Web Development",

    description:
      "Web applications, interfaces, websites and interactive digital experiences.",
  },

  {
    icon: Database,

    title: "Database Systems",

    description:
      "Data modelling, database design, information management and backend integration.",
  },

  {
    icon: Layers,

    title: "Software & Systems",

    description:
      "Software solutions, system design, problem-solving and application development.",
  },
];


// ==========================================
// PROJECTS COMPONENT
// ==========================================

function Projects() {
  return (
    <div className="projects-page">

      {/* HERO SECTION */}
      <section className="projects-hero">

        <span className="projects-kicker">
          PROJECTS · TECHNOLOGY · BUILDING
        </span>

        <h1>
          Turning ideas
          <span> into working solutions.</span>
        </h1>

        <p>
          A collection of projects, experiments and technological
          ideas that reflect my interest in software development,
          system design, data and solving real-world problems.
        </p>

        <a
          href="#project-work"
          className="projects-hero-link"
        >
          Explore my projects
          <ArrowUpRight size={17} />
        </a>

      </section>


      {/* INTRODUCTION */}
      <section
        className="projects-intro"
        id="project-work"
      >

        <span className="projects-overline">
          01 / PROJECT WORK
        </span>

        <h2>
          I believe technology becomes meaningful when it solves
          real problems.
        </h2>

        <p>
          My interest in IT goes beyond learning programming
          languages. I enjoy exploring how systems work, how
          information is organised, how applications are designed
          and how technology can be used to improve the way
          people do things.
        </p>

      </section>


      {/* COMPLETED AND FEATURED PROJECTS */}
      <section className="completed-projects-section">

        <div className="projects-section-heading">

          <span className="projects-overline">
            02 / PROJECT PORTFOLIO
          </span>

          <h2>
            Solutions I have designed and developed.
          </h2>

          <p>
            Explore selected digital systems and applications
            developed to address practical needs in health,
            education and community engagement.
          </p>

        </div>


        {/* PROJECT CARDS */}
        <div className="completed-projects-grid">

          {completedProjects.map((project) => (

            <article
              className="completed-project-card"
              key={project.number}
            >

              {/* PROJECT HEADER */}
              <div className="completed-project-top">

                <span className="completed-project-number">
                  PROJECT {project.number}
                </span>

                <span className="completed-project-status">
                  {project.status}
                </span>

              </div>


              {/* CATEGORY */}
              <span className="project-category">
                {project.category}
              </span>


              {/* TITLE */}
              <h3>
                {project.title}
              </h3>


              {/* DESCRIPTION */}
              <p className="completed-project-description">
                {project.description}
              </p>


              {/* PROBLEM */}
              <div className="project-problem">

                <span>THE PROBLEM</span>

                <p>
                  {project.problem}
                </p>

              </div>


              {/* APPROACH */}
              <div className="project-solution">

                <span>THE APPROACH</span>

                <p>
                  {project.solution}
                </p>

              </div>


              {/* TECHNOLOGIES */}
              <div className="completed-project-tech">

                {project.technologies.map((tech) => (

                  <span key={tech}>
                    {tech}
                  </span>

                ))}

              </div>


              {/* LIVE PROJECT LINK */}
              <div className="completed-project-links">

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore Live Project
                  <ArrowUpRight size={16} />
                </a>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* TECHNICAL INTERESTS */}
      <section className="projects-areas">

        <div className="projects-section-heading">

          <span className="projects-overline">
            03 / TECHNICAL INTERESTS
          </span>

          <h2>
            Areas I explore and build in.
          </h2>

          <p>
            My technical interests span several areas of
            information technology and software development.
          </p>

        </div>


        <div className="projects-areas-grid">

          {areas.map((area, index) => {

            const Icon = area.icon;

            return (

              <article
                className="projects-area-card"
                key={area.title}
              >

                <span className="projects-area-number">
                  0{index + 1}
                </span>

                <Icon
                  size={27}
                  strokeWidth={1.5}
                />

                <h3>
                  {area.title}
                </h3>

                <p>
                  {area.description}
                </p>

              </article>

            );

          })}

        </div>

      </section>


      {/* FUTURE PROJECTS */}
      <section className="projects-future">

        <span className="projects-overline">
          04 / MORE PROJECTS TO COME
        </span>

        <h2>
          This portfolio will continue to grow.
        </h2>

        <p>
          As I build more applications, explore new technologies
          and work on different ideas, I will continue adding
          projects here. Each project will tell its own story:
          the problem, the process, the technology and what
          I learned.
        </p>


        <div className="projects-future-note">

          <span>
            PORTFOLIO IN PROGRESS
          </span>

          <h3>
            More work. More experiments. More solutions.
          </h3>

          <p>
            I am continuously learning, building and improving.
            This page will evolve alongside that journey.
          </p>

        </div>

      </section>


      {/* CLOSING SECTION */}
      <section className="projects-closing">

        <span className="projects-overline">
          05 / LET'S BUILD
        </span>

        <h2>
          Have an idea or a problem worth solving?
        </h2>

        <p>
          I am open to conversations, collaborations and
          opportunities to work on meaningful technology.
        </p>

        <a
          href="/#contact"
          className="projects-closing-link"
        >
          Get in touch
          <ArrowUpRight size={17} />
        </a>

      </section>

    </div>
  );
}

export default Projects;
