import React, { useEffect, useState } from "react";
import { Github, Linkedin, ArrowRight, MapPin, ChevronRight } from "lucide-react";
import { personalInfo, stats, skillCategories } from "../../data/mock";

/* ======================================================
   HERO 4 — Bold Bento Grid / Magazine Split
   ====================================================== */
const TECH_LOGOS = [
  { name: "React",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",      color: "#61DAFB" },
  { name: "Node.js",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",    color: "#339933" },
  { name: "MongoDB",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",  color: "#47A248" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", color: "#3178C6" },
  { name: "AWS",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg", color: "#FF9900" },
  { name: "Express",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg", color: "#e0e0e0" },
];

const Hero4 = () => {
  const [imgErr, setImgErr] = useState({});

  useEffect(() => {
    // Subtle grid dot background via canvas
    const canvas = document.getElementById("hero4-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const dotGap = 36;
    for (let x = 0; x < canvas.width; x += dotGap) {
      for (let y = 0; y < canvas.height; y += dotGap) {
        ctx.beginPath();
        ctx.arc(x, y, 0.8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245,197,24,0.08)";
        ctx.fill();
      }
    }
  }, []);

  return (
    <section className="hero4-section">
      <canvas id="hero4-canvas" className="hero-canvas" />
      <div className="hero4-flare-tl" />
      <div className="hero4-flare-br" />

      <div className="hero4-inner">

        {/* ── TOP ROW ── */}
        <div className="hero4-top-row">
          {/* Big name block */}
          <div className="hero4-name-block">
            <div className="hero4-eyebrow">
              <span className="hero4-eye-dot" />
              <span>Available for Opportunities</span>
            </div>
            <h1 className="hero4-name">
              <span className="hero4-name-first">Vinoth</span>
              <em className="hero4-name-last">kumar</em>
            </h1>
            <div className="hero4-title-bar">
              <div className="hero4-title-line" />
              <span className="hero4-title-text">Full Stack MERN Developer</span>
              <div className="hero4-title-line" />
            </div>
          </div>

          {/* Stats bento cards */}
          <div className="hero4-stats-bento">
            {stats.map((s, i) => (
              <div key={s.label} className={`hero4-stat-cell ${i === 0 ? "hero4-stat-featured" : ""}`}>
                <div className="hero4-stat-num">{s.value}</div>
                <div className="hero4-stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── BOTTOM ROW ── */}
        <div className="hero4-bottom-row">
          {/* Bio + CTAs */}
          <div className="hero4-bio-col">
            <p className="hero4-bio">
              2 years shipping production-grade enterprise apps at{" "}
              <strong className="hero4-company">Insytix Technologies</strong>.
              I cut AWS costs by <strong className="hero4-company">46%</strong>, replaced Jira, and turned
              days of manual work into minutes with automation.
            </p>
            <div className="hero4-cta-row">
              <a
                href="#projects"
                onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
                className="hero4-btn-primary"
              >
                VIEW PROJECTS <ArrowRight size={17} />
              </a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hero4-btn-ghost">
                <Github size={16} /> GITHUB
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hero4-btn-ghost">
                <Linkedin size={16} /> LINKEDIN
              </a>
            </div>
            <div className="hero4-location">
              <MapPin size={13} />
              <span>Tenkasi, Tamil Nadu, India</span>
            </div>
          </div>

          {/* Tech stack grid */}
          <div className="hero4-tech-col">
            <div className="hero4-tech-label">TECH STACK</div>
            <div className="hero4-tech-grid">
              {TECH_LOGOS.map(t => (
                <div key={t.name} className="hero4-tech-cell" title={t.name}>
                  {!imgErr[t.name] ? (
                    <img
                      src={t.icon} alt={t.name}
                      className="hero4-tech-img"
                      style={{ filter: t.name === "Express" || t.name === "AWS" ? "brightness(1.5)" : "none" }}
                      onError={() => setImgErr(p => ({ ...p, [t.name]: true }))}
                    />
                  ) : (
                    <span style={{ color: t.color, fontFamily: "var(--mono)", fontSize: "0.7rem", fontWeight: 700 }}>
                      {t.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <span className="hero4-tech-name">{t.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Savings highlight card */}
          <div className="hero4-savings-card">
            <div className="hero4-savings-label">MONTHLY SAVINGS</div>
            <div className="hero4-savings-num">₹59,500</div>
            <div className="hero4-savings-sub">Delivered via cloud optimization,<br />SaaS replacement &amp; automation</div>
            <a
              href="#experience"
              onClick={e => { e.preventDefault(); document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }); }}
              className="hero4-savings-link"
            >
              See impact <ChevronRight size={14} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero4;
