import {
  HiOutlineLightBulb,
  HiOutlineCodeBracket,
  HiOutlineRocketLaunch,
} from "react-icons/hi2";
import Reveal from "../components/Reveal";
import { METHODOLOGY } from "../data/methodology";
import "./methodology.css";

const ICON_MAP = {
  HiOutlineLightBulb,
  HiOutlineCodeBracket,
  HiOutlineRocketLaunch,
};

export default function Methodology() {
  return (
    <section id="methodology" className="section methodology">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">methodology</p>
          <h2 className="section-title">My Development Process</h2>
          <p className="section-desc">
            A structured approach to turning ideas into reliable, user-focused
            web applications — from initial planning to final deployment.
          </p>
        </div>

        <div className="methodology__grid">
          {METHODOLOGY.map((t, i) => {
            const Icon = ICON_MAP[t.icon];
            return (
              <Reveal
                key={t.id}
                className="methodology-card glass-panel"
                delay={i * 0.1}
              >
                <div className="methodology-card__header">
                  <div className="methodology-card__mark">
                    {Icon && <Icon size={26} />}
                  </div>
                  <span className="methodology-card__number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="methodology-card__title">{t.title}</h3>
                <p className="methodology-card__quote">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
