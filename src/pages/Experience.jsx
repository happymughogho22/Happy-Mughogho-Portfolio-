
import {
  GraduationCap,
  Users,
  BriefcaseBusiness,
  BookOpen,
  Award,
  ArrowRight
} from "lucide-react";

import "./Experience.css";

const experiences = [
  {
    category: "EDUCATION & LEADERSHIP",
    role: "Deputy Headteacher",
    organisation: "Nzeru Private Boarding Secondary",
    period: "January 2026",
    description:
      "An educational leadership responsibility involving institutional coordination, supporting teaching and learning, and contributing to the academic environment.",
    highlights: [
      "Educational leadership and coordination",
      "Supporting teaching and learning",
      "Working with staff and students"
    ]
  },
  {
    category: "TEACHING",
    role: "Teacher & Tutor",
    organisation: "Teaching and tutoring experience",
    period: "Since 2019",
    description:
      "My teaching journey has involved supporting learners across different subjects and learning environments, including Mathematics, Physics, Biology and Information Technology.",
    highlights: [
      "Teaching and learner support",
      "Explaining complex concepts in accessible ways",
      "Supporting academic development"
    ]
  }
];

const leadership = [
  {
    role: "President",
    organisation: "MUBAS Computing / Computer Science Society",
    description:
      "Student leadership, representation and engagement within the computing community."
  },
  {
    role: "President",
    organisation: "QS Impact MUBAS Council",
    description:
      "Leadership and participation in student initiatives connected to impact and institutional engagement."
  },
  {
    role: "Prayer Director",
    organisation: "MUBAS UCC Protocol",
    description:
      "A responsibility involving service, coordination and participation in the university Christian community."
  },
  {
    role: "Chairperson / Chairperson-elect",
    organisation: "Chankhomi Alumni",
    description:
      "Alumni leadership, community connection and participation in collective initiatives."
  }
];

function Experience() {
  return (
    <div className="experience-page">

      <section className="experience-hero">
        <span className="experience-kicker">
          PROFESSIONAL EXPERIENCE & LEADERSHIP
        </span>

        <h1>
          Learning to lead.
          <span> Growing through service.</span>
        </h1>

        <p>
          My experiences in education, leadership and community
          engagement have shaped my understanding of responsibility,
          collaboration and purposeful contribution.
        </p>

        <a href="#professional-journey" className="experience-button">
          Explore my experience <ArrowRight size={17} />
        </a>
      </section>

      <section className="experience-intro" id="professional-journey">
        <span className="experience-overline">
          01 / PROFESSIONAL JOURNEY
        </span>

        <h2>Experience shaped by people, responsibility and learning.</h2>

        <p>
          I have developed experience across teaching, educational
          leadership and student leadership. These different
          responsibilities have helped me develop communication,
          organisation, problem-solving and people-management skills.
        </p>
      </section>

      <section className="professional-experience">
        <div className="experience-section-heading">
          <span className="experience-overline">
            02 / PROFESSIONAL EXPERIENCE
          </span>
          <h2>Work and educational responsibilities.</h2>
        </div>

        <div className="experience-timeline">
          {experiences.map((item, index) => (
            <article className="experience-item" key={item.role + index}>
              <div className="experience-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="experience-card">
                <span className="experience-category">
                  {item.category}
                </span>

                <h3>{item.role}</h3>
                <h4>{item.organisation}</h4>
                <span className="experience-period">{item.period}</span>

                <p>{item.description}</p>

                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="leadership-section">
        <div className="experience-section-heading">
          <span className="experience-overline">
            03 / LEADERSHIP & SERVICE
          </span>
          <h2>Leadership is also about service.</h2>
          <p>
            Beyond formal employment, I have taken on leadership
            responsibilities in student organisations, faith-based
            communities and alumni engagement.
          </p>
        </div>

        <div className="leadership-grid">
          {leadership.map((item, index) => (
            <article className="leadership-card" key={item.organisation}>
              <span className="leadership-number">
                0{index + 1}
              </span>

              <Users size={25} />

              <h3>{item.role}</h3>
              <h4>{item.organisation}</h4>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-skills">
        <span className="experience-overline">
          04 / WHAT THESE EXPERIENCES HAVE TAUGHT ME
        </span>

        <h2>Skills developed through responsibility.</h2>

        <div className="experience-skill-list">
          <span>Leadership & coordination</span>
          <span>Communication</span>
          <span>Teaching & mentorship</span>
          <span>Team collaboration</span>
          <span>Problem-solving</span>
          <span>Organisation & planning</span>
          <span>Public engagement</span>
          <span>Adaptability</span>
        </div>
      </section>

      <section className="experience-closing">
        <span className="experience-overline">
          05 / CONTINUING THE JOURNEY
        </span>

        <h2>Every responsibility is an opportunity to grow.</h2>

        <p>
          I remain interested in opportunities that allow me to
          contribute through technology, education, leadership
          and meaningful collaboration.
        </p>
      </section>

    </div>
  );
}

export default Experience;
