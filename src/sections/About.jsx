import Reveal from "../components/Reveal";
import { STATS } from "../data/stats";
import { useCounter } from "../hooks/useCounter";
import "./about.css";

function StatCard({ stat, index }) {
  const { ref, value } = useCounter(stat.value);
  return (
    <Reveal
      as="div"
      className="stat-card glass-panel"
      delay={index * 0.08}
      ref={ref}
    >
      <span className="stat-card__value">
        {value}
        <span className="stat-card__suffix">{stat.suffix}</span>
      </span>
      <span className="stat-card__label">{stat.label}</span>
    </Reveal>
  );
}

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__grid">
          <Reveal direction="right" className="about__intro glass-panel">
            <p className="eyebrow">about</p>
            <h2 className="section-title">
              Building for the person on the other side of the screen.
            </h2>
            <p className="section-desc" style={{ marginTop: "var(--space-4)" }}>
              I'm a Full-Stack Developer who builds complete web applications —
              from responsive interfaces to the APIs and databases behind them.
              I work with React and Next.js on the frontend, and Node.js and
              Express.js on the backend, focusing on clean code, performance,
              and reliable user experiences.
            </p>
            <p className="section-desc" style={{ marginTop: "var(--space-3)" }}>
              When I'm not building features, I'm refining an API or optimizing
              a database query — always looking beyond the interface to
              understand how everything works together.
            </p>
          </Reveal>

          <div className="about__stats">
            {STATS.map((stat, i) => (
              <StatCard key={stat.id} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
