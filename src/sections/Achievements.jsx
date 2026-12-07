import {
  HiOutlineArrowRight,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineCalendarDays,
  HiOutlineChartBarSquare,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineCodeBracket,
  HiOutlineDocumentText,
  HiOutlineLightBulb,
  HiOutlineRocketLaunch,
  HiOutlineShieldCheck,
  HiOutlineServerStack,
  HiOutlineUsers,
  HiOutlineWrenchScrewdriver,
  HiOutlineArrowsRightLeft,
  HiOutlineClipboardDocumentCheck,
  HiOutlineCircleStack,
} from "react-icons/hi2";
import Reveal from "../components/Reveal";
import Gallery from "../components/Gallery";
import { HACKATHON_PROJECT } from "../data/achievements";
import "./achievements.css";

const FEATURE_ICONS = {
  users: HiOutlineUsers,
  transfer: HiOutlineArrowsRightLeft,
  document: HiOutlineDocumentText,
  shield: HiOutlineShieldCheck,
  chart: HiOutlineChartBarSquare,
};

const CONTRIBUTION_ICONS = {
  planning: HiOutlineLightBulb,
  code: HiOutlineCodeBracket,
  dashboard: HiOutlineChartBarSquare,
  testing: HiOutlineWrenchScrewdriver,
};

function formatDate(dateString) {
  // Noon avoids date shifts caused by local timezone offsets.
  return new Date(`${dateString}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function SectionHeading({ id, eyebrow, title, description, centered = false }) {
  return (
    <div
      className={`hackathon__section-heading${centered ? " is-centered" : ""}`}
    >
      {eyebrow && <p className="hackathon__eyebrow">{eyebrow}</p>}
      <h3 id={id}>{title}</h3>
      {description && (
        <p className="hackathon__section-description">{description}</p>
      )}
    </div>
  );
}

export default function Achievements() {
  const project = HACKATHON_PROJECT;

  return (
    <section id="achievements" className="section achievements hackathon-page">
      <div className="container">
        {/* HERO */}
        <div className="hackathon__hero">
          <Reveal className="hackathon__hero-copy" direction="up">
            <p className="eyebrow">HACKATHON CASE STUDY</p>
            <div className="hackathon__hero-kicker">
              BUILD FOR SYRIA · TEAM PROJECT
            </div>
            <h2 className="hackathon__title">
              Build for Syria <span>Hackathon</span>
            </h2>
            <p className="hackathon__hero-lead">
              From a real-world challenge to a functional sports management MVP
              — built collaboratively in just seven hours.
            </p>

            <div className="hackathon__hero-meta">
              <span>
                <HiOutlineCalendarDays /> {formatDate(project.date)}
              </span>
              <span>
                <HiOutlineClock /> {project.duration}
              </span>
              <span>
                <HiOutlineUsers /> {project.projectType}
              </span>
            </div>

            <div className="hackathon__hero-actions">
              <a
                className="hackathon__button hackathon__button--primary"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                View GitHub Repository <HiOutlineArrowTopRightOnSquare />
              </a>
              <a
                className="hackathon__text-link"
                href="#hackathon-contribution"
              >
                Explore my contribution <HiOutlineArrowRight />
              </a>
            </div>
          </Reveal>

          <Reveal
            className="hackathon__hero-media"
            direction="left"
            delay={0.12}
          >
            <div className="hackathon__media-glow" />
            <div className="hackathon__hero-frame">
              <img
                className="hackathon__hero-image"
                src="/images/hackathon/hackathon-12.jpeg"
                alt="Hackathon project dashboard preview"
              />
            </div>
          </Reveal>
        </div>

        {/* PROJECT SNAPSHOT */}
        <Reveal className="hackathon__stats glass-panel" delay={0.08}>
          <div className="hackathon__stat hackathon__stat--highlight">
            <strong>{project.coverage}</strong>
            <span>{project.coverageLabel}</span>
            <small>{project.coverageNote}</small>
          </div>
          <div className="hackathon__stat">
            <strong>
              7 <em>hrs</em>
            </strong>
            <span>Development time</span>
            <small>From planning to the first MVP</small>
          </div>
          <div className="hackathon__stat">
            <strong>4</strong>
            <span>Account types</span>
            <small>Different access levels</small>
          </div>
          <div className="hackathon__stat">
            <strong>MVP</strong>
            <span>First release</span>
            <small>A functional initial product</small>
          </div>
        </Reveal>

        {/* OVERVIEW + CHALLENGE */}
        <section
          className="hackathon__section hackathon__overview"
          aria-labelledby="hackathon-overview-title"
        >
          <Reveal className="hackathon__overview-intro">
            <SectionHeading
              id="hackathon-overview-title"
              eyebrow="01 / PROJECT OVERVIEW"
              title="A real challenge. A focused solution."
              description={project.introduction}
            />
            <p className="hackathon__body-copy">{project.summary}</p>
          </Reveal>
          <Reveal
            className="hackathon__challenge-card glass-panel"
            direction="left"
            delay={0.08}
          >
            <div className="hackathon__card-icon">
              <HiOutlineLightBulb />
            </div>
            <p className="hackathon__eyebrow">THE CHALLENGE</p>
            <h3>Bringing complex sports data into one place.</h3>
            <p>{project.challenge}</p>
            <div className="hackathon__challenge-footer">
              <span>Challenge presented by</span>
              <strong>Ministry of Sports and Youth · Syria</strong>
            </div>
          </Reveal>
        </section>

        {/* SOLUTION */}
        <section
          className="hackathon__section"
          aria-labelledby="hackathon-solution-title"
        >
          <Reveal>
            <SectionHeading
              id="hackathon-solution-title"
              eyebrow="02 / OUR SOLUTION"
              title="One platform. Connected workflows."
              description="The MVP brought key sports administration processes together through a centralized platform."
            />
          </Reveal>
          <div className="hackathon__feature-grid">
            {project.features.map((feature, index) => {
              const Icon = FEATURE_ICONS[feature.icon] || HiOutlineCheckCircle;
              return (
                <Reveal key={feature.number} delay={index * 0.06}>
                  <article className="hackathon__feature-card glass-panel">
                    <div className="hackathon__feature-top">
                      <span>{feature.number}</span>
                      <Icon />
                    </div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* VISUAL GALLERY */}
        <section
          className="hackathon__section"
          aria-labelledby="hackathon-gallery-title"
        >
          <Reveal>
            <SectionHeading
              id="hackathon-gallery-title"
              eyebrow="03 / PRODUCT & HACKATHON WALKTHROUGH"
              title="A closer look at the platform."
              description="Explore the tools built to manage players, clubs, and contracts."
            />
          </Reveal>
          <Gallery array={project.galleryProducts} />
          <Reveal>
            <SectionHeading
              id="hackathon-gallery-title"
              title="Beyond the Code."
              description="A glimpse into our hackathon experience — bringing people, ideas, and teamwork together to build a real-world solution."
            />
          </Reveal>
          <Gallery array={project.galleryHackathon} />
        </section>

        {/* PERSONAL CONTRIBUTION */}
        <section
          id="hackathon-contribution"
          className="hackathon__section hackathon__contribution"
          aria-labelledby="hackathon-contribution-title"
        >
          <Reveal className="hackathon__contribution-intro">
            <SectionHeading
              id="hackathon-contribution-title"
              eyebrow="04 / MY CONTRIBUTION"
              title="My role in bringing the MVP to life."
              description="I primarily contributed as a Frontend Developer, while also taking part in technical planning, project structure, testing, and problem solving."
            />
            <div className="hackathon__role-callout">
              <span className="hackathon__role-icon">
                <HiOutlineCodeBracket />
              </span>
              <div>
                <small>MY PRIMARY ROLE</small>
                <strong>{project.role}</strong>
              </div>
            </div>
          </Reveal>
          <div className="hackathon__contribution-list">
            {project.contributions.map((item, index) => {
              const Icon =
                CONTRIBUTION_ICONS[item.icon] || HiOutlineCheckCircle;
              return (
                <Reveal key={item.number} delay={index * 0.07}>
                  <article className="hackathon__contribution-item">
                    <span className="hackathon__contribution-number">
                      {item.number}
                    </span>
                    <span className="hackathon__contribution-icon">
                      <Icon />
                    </span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ARCHITECTURE + TECH STACK */}
        <section
          className="hackathon__section"
          aria-labelledby="hackathon-architecture-title"
        >
          <Reveal>
            <SectionHeading
              id="hackathon-architecture-title"
              eyebrow="05 / ARCHITECTURE & TECHNOLOGY"
              title="How the application was built."
              description="The project was organized into a separate frontend and backend, with Supabase supporting the data layer."
            />
          </Reveal>
          <Reveal className="hackathon__architecture glass-panel">
            <div className="hackathon__architecture-node">
              <span className="hackathon__architecture-icon">
                <HiOutlineCodeBracket />
              </span>
              <div>
                <small>CLIENT APPLICATION</small>
                <strong>Frontend</strong>
                <p>React · Vite · TypeScript</p>
              </div>
            </div>
            <div className="hackathon__architecture-connector">
              <span>API COMMUNICATION</span>
              <i />
            </div>
            <div className="hackathon__architecture-node">
              <span className="hackathon__architecture-icon">
                <HiOutlineServerStack />
              </span>
              <div>
                <small>SERVER APPLICATION</small>
                <strong>Backend</strong>
                <p>Node.js · Express · TypeScript</p>
              </div>
            </div>
            <div className="hackathon__architecture-connector">
              <span>DATA OPERATIONS</span>
              <i />
            </div>
            <div className="hackathon__architecture-node">
              <span className="hackathon__architecture-icon">
                <HiOutlineCircleStack />
              </span>
              <div>
                <small>DATA PLATFORM</small>
                <strong>Supabase</strong>
                <p>SQL schema · Database workflows</p>
              </div>
            </div>
          </Reveal>

          <div className="hackathon__stack-grid">
            {project.techStack.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.08}>
                <article className="hackathon__stack-card glass-panel">
                  <div className="hackathon__stack-heading">
                    {index === 0 ? (
                      <HiOutlineCodeBracket />
                    ) : index === 1 ? (
                      <HiOutlineServerStack />
                    ) : (
                      <HiOutlineCircleStack />
                    )}
                    <div>
                      <h4>{group.title}</h4>
                      <p>{group.description}</p>
                    </div>
                  </div>
                  <div className="hackathon__tags">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ENGINEERING DETAILS */}
        <section
          className="hackathon__section"
          aria-labelledby="hackathon-engineering-title"
        >
          <Reveal>
            <SectionHeading
              id="hackathon-engineering-title"
              eyebrow="06 / ENGINEERING DETAILS"
              title="More than just the interface."
              description="The repository also documents backend and database work that supported the MVP."
            />
          </Reveal>
          <div className="hackathon__engineering-grid">
            {project.engineering.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="hackathon__engineering-item">
                  <HiOutlineClipboardDocumentCheck />
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="hackathon__engineering-note">
            <HiOutlineShieldCheck />
            <p>
              Repository setup also documents environment-file exclusion through{" "}
              <code>.gitignore</code> and a warning not to commit secrets or
              credentials.
            </p>
          </div>
        </section>

        {/* OUTCOME & LEARNINGS */}
        <section
          className="hackathon__section hackathon__outcome-section"
          aria-labelledby="hackathon-outcome-title"
        >
          <Reveal className="hackathon__outcome-card glass-panel">
            <div className="hackathon__outcome-copy">
              <p className="hackathon__eyebrow">07 / OUTCOME & TAKEAWAYS</p>
              <h3 id="hackathon-outcome-title">
                A first MVP, delivered under pressure.
              </h3>
              <p>
                Within seven hours, our team delivered the first MVP of the
                platform. Based on our assessment, it addressed approximately
                95% of the technical challenge requirements.
              </p>
              <p>
                The experience reinforced the value of clear planning, focused
                prioritization, data-driven interfaces, and close collaboration
                when turning complex requirements into a working product.
              </p>
            </div>
            <div className="hackathon__learnings">
              <h4>What I took away</h4>
              {project.learnings.map((learning) => (
                <div key={learning}>
                  <HiOutlineCheckCircle />
                  <span>{learning}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* LINKS */}
        <Reveal className="hackathon__final-cta">
          <div className="hackathon__final-cta-icon">
            <HiOutlineRocketLaunch />
          </div>
          <div className="hackathon__final-cta-copy">
            <p className="hackathon__eyebrow">EXPLORE THE PROJECT</p>
            <h3>Want to see the project structure?</h3>
            <p>
              Explore the repository for the frontend, backend, setup
              instructions, SQL scripts, and test commands.
            </p>
          </div>
          <div className="hackathon__final-cta-actions">
            <a
              className="hackathon__button hackathon__button--primary"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub Repository <HiOutlineArrowTopRightOnSquare />
            </a>
            <a
              className="hackathon__button hackathon__button--secondary"
              href={project.linkedInUrl}
              target="_blank"
              rel="noreferrer"
            >
              Original LinkedIn Post <HiOutlineArrowTopRightOnSquare />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
