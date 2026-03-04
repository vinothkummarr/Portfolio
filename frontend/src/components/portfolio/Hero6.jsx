import React from "react";
import { Github, Linkedin, ArrowRight, MapPin, Code2 } from "lucide-react";
import { personalInfo, stats } from "../../data/mock";

const TECH_LIST = [
  "React", "Node.js", "MongoDB", "TypeScript", "Express.js",
  "AWS EC2", "AWS Lambda", "Mongoose", "Redux", "JWT", "REST APIs",
  "Passport.js", "Jest", "Git", "Postman",
];

/* ======================================================
   HERO 6 — Brutalist Grid
   Hard-edge black-and-yellow construction aesthetic.
   NO rounded corners. Pure geometric power.
   ====================================================== */
const Hero6 = () => {
  return (
    <section className="hero6-section">

      {/* Background grid lines */}
      <div className="hero6-grid-overlay" />

      <div className="hero6-inner">

        {/* ── PANEL A: Yellow accent left bar ── */}
        <div className="hero6-panel-a">
          <div className="hero6-panel-a-top">
            <span className="hero6-index">01</span>
            <span className="hero6-slash">/</span>
            <span className="hero6-index-label">DEVELOPER</span>
          </div>

          <div className="hero6-monogram">VK</div>
          <div className="hero6-year">2024→</div>

          <div className="hero6-avail">
            <span className="hero6-avail-dot" />
            OPEN TO WORK
          </div>

          <div className="hero6-location-box">
            <MapPin size={12} />
            <span>Tenkasi, India</span>
          </div>
        </div>

        {/* ── PANEL B: Main content ── */}
        <div className="hero6-panel-b">

          {/* Name row */}
          <div className="hero6-name-row">
            <h1 className="hero6-name">
              <span className="hero6-name-line1">VINOTH</span>
              <span className="hero6-name-line2">KUMAR R</span>
            </h1>
            <div className="hero6-name-tag">
              <Code2 size={14} />
              Full Stack MERN Developer
            </div>
          </div>

          {/* Hard divider */}
          <div className="hero6-rule" />

          {/* Bio */}
          <p className="hero6-bio">
            2 YEARS BUILDING PRODUCTION ENTERPRISE APPLICATIONS AT{" "}
            <span className="hero6-highlight">INSYTIX TECHNOLOGIES</span>.
            REDUCED AWS COSTS BY{" "}
            <span className="hero6-highlight">₹45,000/MO</span>,
            REPLACED JIRA ({" "}
            <span className="hero6-highlight">₹8,500/MO</span>{" "}
            SAVED), AUTOMATED BIOMETRIC HR PROCESSING FROM DAYS TO MINUTES.
          </p>

          {/* Stats row — hard bordered cells */}
          <div className="hero6-stats-row">
            {stats.map(s => (
              <div key={s.label} className="hero6-stat-cell">
                <div className="hero6-stat-num">{s.value}</div>
                <div className="hero6-stat-lbl">{s.label.toUpperCase()}</div>
              </div>
            ))}
          </div>

          {/* Hard divider */}
          <div className="hero6-rule" />

          {/* Tech list — horizontal, monospace */}
          <div className="hero6-tech-row">
            <span className="hero6-tech-label">STACK//</span>
            <div className="hero6-tech-list">
              {TECH_LIST.map((t, i) => (
                <span key={t} className="hero6-tech-item">
                  {t}{i < TECH_LIST.length - 1 && <span className="hero6-tech-sep"> — </span>}
                </span>
              ))}
            </div>
          </div>

          {/* CTA row */}
          <div className="hero6-cta-row">
            <a
              href="#projects"
              onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
              className="hero6-btn-primary"
            >
              VIEW PROJECTS <ArrowRight size={16} />
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hero6-btn-outline">
              <Github size={16} /> GITHUB
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hero6-btn-outline">
              <Linkedin size={16} /> LINKEDIN
            </a>
          </div>
        </div>

      </div>

      {/* Bottom ticker */}
      <div className="hero6-ticker-wrap">
        <div className="hero6-ticker">
          {[...Array(4)].flatMap(() =>
            ["FULL STACK MERN DEVELOPER", "₹59,500/MO SAVED", "2+ YEARS EXP", "10+ PROJECTS", "AVAILABLE NOW"]
              .map((t, i) => (
                <span key={`${t}-${Math.random()}`} className="hero6-tick-item">
                  {t} <span className="hero6-tick-sep">▲</span>
                </span>
              ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero6;
