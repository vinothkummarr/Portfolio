import React, { useEffect, useRef, useState } from "react";
import { Github, Linkedin, ArrowRight, MapPin } from "lucide-react";
import { personalInfo, stats } from "../../data/mock";

/* Orbiting tech items */
const ORBIT_ITEMS = [
  { name: "React",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",      color: "#61DAFB", angle: 0   },
  { name: "Node.js",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",    color: "#339933", angle: 60  },
  { name: "MongoDB",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",  color: "#47A248", angle: 120 },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", color: "#3178C6", angle: 180 },
  { name: "AWS",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg", color: "#FF9900", angle: 240 },
  { name: "Express",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",  color: "#e0e0e0", angle: 300 },
];

/* ======================================================
   HERO 7 — Cinematic Orbit
   Pure black stage. Spotlight glow. Tech orbits
   around a central "Product Engineer" card. Name
   appears large below. Film-noir developer aesthetic.
   ====================================================== */
const OrbitalItem = ({ name, icon, color, angle }) => {
  const [err, setErr] = useState(false);
  return (
    <div
      className="orbit-item"
      style={{ "--angle": `${angle}deg`, "--color": color }}
    >
      <div className="orbit-card">
        {!err ? (
          <img
            src={icon} alt={name}
            className="orbit-icon"
            style={{ filter: name === "Express" || name === "AWS" ? "brightness(3)" : "none" }}
            onError={() => setErr(true)}
          />
        ) : (
          <span className="orbit-initial" style={{ color }}>{name.slice(0, 2).toUpperCase()}</span>
        )}
        <span className="orbit-label" style={{ color }}>{name}</span>
      </div>
    </div>
  );
};

const Hero7 = () => {
  const spotRef = useRef(null);

  /* Mouse parallax on spotlight */
  useEffect(() => {
    const section = spotRef.current;
    if (!section) return;
    const move = (e) => {
      const rect = section.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * 100;
      const cy = ((e.clientY - rect.top) / rect.height) * 100;
      const glow = section.querySelector(".hero7-spotlight");
      if (glow) {
        glow.style.background = `radial-gradient(ellipse 50% 50% at ${cx}% ${cy}%, rgba(245,197,24,0.1) 0%, transparent 65%)`;
      }
    };
    section.addEventListener("mousemove", move);
    return () => section.removeEventListener("mousemove", move);
  }, []);

  return (
    <section className="hero7-section" ref={spotRef}>
      {/* Dynamic spotlight — follows mouse */}
      <div className="hero7-spotlight" />
      {/* Fixed center glow behind orbit */}
      <div className="hero7-center-glow" />
      <div className="hero7-center-glow-inner" />

      {/* Film-grain texture overlay */}
      <div className="hero7-grain" />

      <div className="hero7-inner">

        {/* ── ORBIT SYSTEM ── */}
        <div className="hero7-orbit-system">
          {/* Orbit ring visual */}
          <div className="hero7-orbit-ring hero7-ring-outer" />
          <div className="hero7-orbit-ring hero7-ring-inner" />

          {/* Orbiting tech items */}
          {ORBIT_ITEMS.map(item => (
            <OrbitalItem key={item.name} {...item} />
          ))}

          {/* Center card */}
          <div className="hero7-center-card">
            <span className="hero7-center-label">CURRENT ROLE</span>
            <h2 className="hero7-center-title">Product<br />Engineer</h2>
            <div className="hero7-center-company">Insytix Technologies</div>
            <div className="hero7-center-date">Jan 2024 — Present</div>
          </div>
        </div>

        {/* ── RIGHT: Identity + CTA ── */}
        <div className="hero7-identity">
          <div className="hero7-eyebrow">
            <span className="hero7-eye-dot" />
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <h1 className="hero7-name">
            <span className="hero7-first">Vinoth</span>
            <span className="hero7-last">kumar</span>
          </h1>

          <p className="hero7-role">Full Stack MERN Developer</p>

          <p className="hero7-bio">
            2 years building enterprise-grade applications.
            Saved <strong className="hero7-gold">₹59,500/mo</strong>{" "}
            through cloud optimization, tool replacement &amp; automation.
          </p>

          {/* Stat strip */}
          <div className="hero7-stats">
            {stats.slice(0, 3).map(s => (
              <div key={s.label} className="hero7-stat">
                <span className="hero7-stat-val">{s.value}</span>
                <span className="hero7-stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="hero7-cta-row">
            <a
              href="#projects"
              onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
              className="hero7-btn-primary"
            >
              VIEW PROJECTS <ArrowRight size={16} />
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hero7-btn-icon">
              <Github size={18} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hero7-btn-icon">
              <Linkedin size={18} />
            </a>
          </div>

          <div className="hero7-location">
            <MapPin size={13} />
            <span>Tenkasi, Tamil Nadu, India</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero7;
