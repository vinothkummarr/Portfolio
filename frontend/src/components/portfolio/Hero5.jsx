import React, { useEffect, useRef } from "react";
import { Github, Linkedin, ArrowRight, MapPin, Mail } from "lucide-react";
import { personalInfo, stats } from "../../data/mock";

/* ======================================================
   HERO 5 — "Ghost Typography"
   Giant outline name fills viewport as living wallpaper.
   Foreground content floats over it — minimal & editorial.
   ====================================================== */
const Hero5 = () => {
  const shimRef = useRef(null);

  useEffect(() => {
    /* Animate shimmer gradient position on the ghost text */
    let x = -100;
    let rafId;
    const step = () => {
      x += 0.35;
      if (x > 200) x = -100;
      if (shimRef.current) {
        shimRef.current.style.backgroundPosition = `${x}% 50%`;
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section className="hero5-section">
      {/* Ghost background layers */}
      <div className="hero5-ghost-wrap">
        <div className="hero5-ghost-line hero5-ghost-line1" ref={shimRef}>
          VINOTHKUMAR
        </div>
        <div className="hero5-ghost-line hero5-ghost-line2">
          DEVELOPER
        </div>
        <div className="hero5-ghost-line hero5-ghost-line3">
          MERN&nbsp;&nbsp;REACT&nbsp;&nbsp;NODE
        </div>
      </div>

      {/* Section flares */}
      <div className="hero5-flare-left" />
      <div className="hero5-flare-right" />

      {/* Foreground content */}
      <div className="hero5-content">
        {/* Top strip */}
        <div className="hero5-top-strip">
          <div className="hero5-badge">
            <span className="hero5-badge-dot" />
            AVAILABLE FOR OPPORTUNITIES
          </div>
          <div className="hero5-location">
            <MapPin size={12} />
            Tenkasi, Tamil Nadu, India
          </div>
        </div>

        {/* Main content grid */}
        <div className="hero5-main-grid">
          {/* Left — Identity */}
          <div className="hero5-identity">
            <h1 className="hero5-name">
              <span className="hero5-first">Vinoth</span>
              <span className="hero5-last">kumar</span>
              <span className="hero5-initial"> R</span>
            </h1>
            <p className="hero5-role">Full Stack MERN Developer</p>
          </div>

          {/* Right — Bio + CTAs */}
          <div className="hero5-bio-col">
            <p className="hero5-bio">
              2 years shipping production-grade enterprise systems at{" "}
              <em className="hero5-company">Insytix Technologies</em>.
              I cut AWS costs by <strong className="hero5-gold">46%</strong>,
              replaced SaaS tools worth{" "}
              <strong className="hero5-gold">₹14,500/mo</strong>, and automated
              weeks of manual work into minutes.
            </p>
            <div className="hero5-ctas">
              <a
                href="#projects"
                onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
                className="hero5-btn-filled"
              >
                VIEW PROJECTS <ArrowRight size={16} />
              </a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hero5-btn-ghost">
                <Github size={15} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hero5-btn-ghost">
                <Linkedin size={15} />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="hero5-btn-ghost">
                <Mail size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom stats strip */}
        <div className="hero5-stats-strip">
          {stats.map((s, i) => (
            <React.Fragment key={s.label}>
              <div className="hero5-stat">
                <span className="hero5-stat-val">{s.value}</span>
                <span className="hero5-stat-lbl">{s.label}</span>
              </div>
              {i < stats.length - 1 && <div className="hero5-stat-div" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero5;
