import React, { useEffect, useState } from "react";
import { Github, Linkedin, ArrowRight, MapPin, Mail } from "lucide-react";
import { personalInfo, stats } from "../../data/mock";

/* ---- TYPEWRITER ---- */
const TypeWriter = ({ words, speed = 75, pause = 1800 }) => {
  const [displayed, setDisplayed] = useState("");
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const cur = words[wi];
    let t;
    if (!del && ci <= cur.length) {
      t = setTimeout(() => { setDisplayed(cur.slice(0, ci)); setCi(c => c + 1); }, speed);
    } else if (!del && ci > cur.length) {
      t = setTimeout(() => setDel(true), pause);
    } else if (del && ci >= 0) {
      t = setTimeout(() => { setDisplayed(cur.slice(0, ci)); setCi(c => c - 1); }, speed / 2);
    } else {
      setDel(false); setWi(i => (i + 1) % words.length); setCi(0);
    }
    return () => clearTimeout(t);
  }, [ci, del, wi, words, speed, pause]);

  return (
    <span>
      {displayed}
      <span style={{ color: "var(--accent)", animation: "blink 1s step-end infinite" }}>|</span>
    </span>
  );
};

/* ======================================================
   HERO 2 — Centered Editorial: Full-width display name
   ====================================================== */
const Hero2 = () => {
  useEffect(() => {
    const canvas = document.getElementById("hero2-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const pts = [];

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 55; i++) {
      pts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.2 + 0.3,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        o: Math.random() * 0.3 + 0.06,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,197,24,${p.o})`; ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section className="hero2-section">
      <canvas id="hero2-canvas" className="hero-canvas" />

      {/* Centered radial glow */}
      <div className="hero2-glow-center" />
      <div className="hero2-glow-bottom" />

      <div className="hero2-inner">
        {/* Eyebrow */}
        <div className="hero2-eyebrow">
          <span className="hero2-eyebrow-dot" />
          <span>Available for New Opportunities</span>
          <span className="hero2-eyebrow-sep" />
          <MapPin size={12} />
          <span>Tenkasi, TN, India</span>
        </div>

        {/* BIG display name — fills width */}
        <div className="hero2-display-name">
          <span className="hero2-name-word">VINOTH</span>
          <span className="hero2-name-accent">KUMAR</span>
          <span className="hero2-name-initial"> R</span>
        </div>

        {/* Divider with typewriter role */}
        <div className="hero2-role-row">
          <div className="hero2-role-line" />
          <div className="hero2-role-text">
            <TypeWriter words={personalInfo.titles} />
          </div>
          <div className="hero2-role-line" />
        </div>

        {/* Bio */}
        <p className="hero2-bio">
          2 years building production-grade enterprise apps at{" "}
          <strong style={{ color: "var(--text2)" }}>Insytix Technologies</strong>.
          {" "}I optimize infra, replace expensive SaaS tools, and ship features that matter.
        </p>

        {/* Stats row */}
        <div className="hero2-stats-row">
          {stats.map(s => (
            <div key={s.label} className="hero2-stat">
              <div className="hero2-stat-val">{s.value}</div>
              <div className="hero2-stat-lbl">{s.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="hero2-ctas">
          <a href="#projects" onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }} className="hero2-btn-primary">
            VIEW PROJECTS <ArrowRight size={17} />
          </a>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hero2-btn-outline">
            <Github size={16} /> GITHUB
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hero2-btn-outline">
            <Linkedin size={16} /> LINKEDIN
          </a>
          <a href={`mailto:${personalInfo.email}`} className="hero2-btn-outline">
            <Mail size={16} /> EMAIL
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero2;
