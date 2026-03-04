import React, { useEffect, useState } from "react";
import { Github, Linkedin, ArrowRight, MapPin, ChevronDown } from "lucide-react";
import { personalInfo } from "../../data/mock";

const FLOAT_CARDS = [
  { id: 1, label: "React",      color: "#61DAFB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", style: { top: "5%",  right: "14%" }, delay: "0s"   },
  { id: 2, label: "AWS",        color: "#FF9900", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg", style: { bottom: "25%", right: "4%"  }, delay: "0.7s" },
  { id: 3, label: "TypeScript", color: "#3178C6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", style: { bottom: "10%", right: "22%" }, delay: "1.2s" },
  { id: 4, label: "MongoDB",    color: "#47A248", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg", style: { top: "26%", right: "2%"  }, delay: "1.7s" },
  { id: 5, label: "Node.js",    color: "#339933", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", style: { top: "53%", right: "17%" }, delay: "0.9s" },
];

const FloatingPill = ({ label, color, icon, style, delay }) => {
  const [imgErr, setImgErr] = useState(false);
  return (
    <div className="float-pill" style={{ ...style, animationDelay: delay }}>
      {!imgErr && icon ? (
        <img src={icon} alt={label} className="float-pill-icon"
          style={{ filter: label === "AWS" ? "brightness(1.2)" : "none" }}
          onError={() => setImgErr(true)} />
      ) : (
        <span className="float-pill-initial" style={{ color }}>{label.slice(0,2)}</span>
      )}
      <span className="float-pill-label" style={{ color }}>{label}</span>
    </div>
  );
};

const Hero = () => {
  useEffect(() => {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const particles = [];

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.1 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.28;
        this.speedY = (Math.random() - 0.5) * 0.28;
        this.opacity = Math.random() * 0.3 + 0.05;
      }
      update() {
        this.x += this.speedX; this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,197,24,${this.opacity})`; ctx.fill();
      }
    }

    for (let i = 0; i < 65; i++) particles.push(new Particle());
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 95) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(245,197,24,${0.055 * (1 - d / 95)})`;
            ctx.lineWidth = 0.4; ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section id="hero" className="hero-section">
      <canvas id="hero-canvas" className="hero-canvas" />

      {/* Multi-point background flares */}
      <div className="hero-flare hero-flare-1" />
      <div className="hero-flare hero-flare-2" />
      <div className="hero-flare hero-flare-3" />

      <div className="hero-inner">
        {/* ---- LEFT: Typography ---- */}
        <div className="hero-left">
          <div className="hero-eyebrow reveal">
            <span className="hero-eyebrow-dot" />
            <span>Available for New Opportunities</span>
          </div>

          {/* POSTER NAME */}
          <div className="hero-poster-name reveal">
            <div className="hero-poster-first">Vinoth</div>
            <div className="hero-poster-last">kumar</div>
          </div>

          <h2 className="hero-role-subtitle reveal">Full Stack MERN Developer</h2>

          <p className="hero-body reveal">
            2 years building production-grade enterprise applications at{" "}
            <strong className="hero-bold">Insytix Technologies</strong>.
            I don't just ship features — I optimize infrastructure,
            replace expensive tools, and save companies real money.
          </p>

          <div className="hero-cta-row reveal">
            <a
              href="#projects"
              onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
              className="hero-cta-primary"
            >
              VIEW PROJECTS <ArrowRight size={18} />
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hero-cta-outline">
              <Github size={17} /> GITHUB
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hero-cta-outline">
              <Linkedin size={17} /> LINKEDIN
            </a>
          </div>

          <div className="hero-location reveal">
            <MapPin size={14} />
            <span>Tenkasi, Tamil Nadu, India</span>
          </div>
        </div>

        {/* ---- RIGHT: Floating cards ---- */}
        <div className="hero-right reveal">
          <div className="hero-float-glow" />
          <div className="hero-float-glow-inner" />

          <div className="hero-role-card">
            <span className="hero-role-label">CURRENT ROLE</span>
            <h2 className="hero-role-title">Product Engineer</h2>
            <div className="hero-role-company">Insytix Technologies</div>
            <div className="hero-role-dates">
              <span>Jan 2024</span>
              <div className="hero-role-dates-line" />
              <span>Present</span>
            </div>
          </div>

          {FLOAT_CARDS.map(pill => <FloatingPill key={pill.id} {...pill} />)}

          <div className="hero-stat-float">
            <div className="hero-stat-float-value">2+</div>
            <div className="hero-stat-float-label">YEARS EXP.</div>
          </div>
        </div>
      </div>

      <button
        className="scroll-indicator"
        onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })}
        aria-label="Scroll down"
      >
        <ChevronDown size={22} />
      </button>
    </section>
  );
};

export default Hero;
