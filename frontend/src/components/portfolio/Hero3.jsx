import React, { useEffect } from "react";
import { Github, Linkedin, ArrowRight, MapPin, Terminal } from "lucide-react";
import { personalInfo, stats, skillCategories } from "../../data/mock";

/* ======================================================
   HERO 3 — Developer Terminal / Code Editor Aesthetic
   ====================================================== */
const techLine = skillCategories.flatMap(c => c.items.map(i => i.name)).slice(0, 14);

const Hero3 = () => {
  useEffect(() => {
    const canvas = document.getElementById("hero3-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const cols = Math.floor(canvas.offsetWidth / 22);
    const drops = Array(cols).fill(1);

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    const chars = "MERN01ReactNodeMongo".split("");
    const rain = () => {
      ctx.fillStyle = "rgba(10,10,10,0.06)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(245,197,24,0.08)";
      ctx.font = "13px JetBrains Mono, monospace";
      for (let i = 0; i < drops.length; i++) {
        const c = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(c, i * 22, drops[i] * 22);
        if (drops[i] * 22 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      animId = requestAnimationFrame(rain);
    };
    rain();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  const lineNums = Array.from({ length: 22 }, (_, i) => i + 1);

  return (
    <section className="hero3-section">
      <canvas id="hero3-canvas" className="hero-canvas" style={{ opacity: 0.4 }} />
      <div className="hero3-left-flare" />

      <div className="hero3-inner">
        {/* LEFT — Code editor panel */}
        <div className="hero3-editor">
          <div className="hero3-editor-bar">
            <div className="hero3-dot hero3-dot-red" />
            <div className="hero3-dot hero3-dot-yellow" />
            <div className="hero3-dot hero3-dot-green" />
            <span className="hero3-file-name">vinothkumar.profile.ts</span>
            <Terminal size={13} style={{ color: "var(--text4)", marginLeft: "auto" }} />
          </div>
          <div className="hero3-editor-body">
            <div className="hero3-line-nums">
              {lineNums.map(n => <div key={n} className="hero3-ln">{n}</div>)}
            </div>
            <div className="hero3-code">
              <div className="h3-line"><span className="h3-kw">const</span> <span className="h3-var">developer</span> <span className="h3-op">=</span> <span className="h3-bracket">{"{"}</span></div>
              <div className="h3-line h3-indent"><span className="h3-key">name</span><span className="h3-op">:</span> <span className="h3-str">"Vinothkumar R"</span><span className="h3-comma">,</span></div>
              <div className="h3-line h3-indent"><span className="h3-key">role</span><span className="h3-op">:</span> <span className="h3-str">"Full Stack MERN Developer"</span><span className="h3-comma">,</span></div>
              <div className="h3-line h3-indent"><span className="h3-key">location</span><span className="h3-op">:</span> <span className="h3-str">"Tenkasi, India"</span><span className="h3-comma">,</span></div>
              <div className="h3-line h3-indent"><span className="h3-key">experience</span><span className="h3-op">:</span> <span className="h3-num">2</span><span className="h3-comma">,</span></div>
              <div className="h3-line h3-indent"><span className="h3-key">company</span><span className="h3-op">:</span> <span className="h3-str">"Insytix Technologies"</span><span className="h3-comma">,</span></div>
              <div className="h3-line h3-indent"><span className="h3-key">stack</span><span className="h3-op">:</span> <span className="h3-bracket">[</span></div>
              {["React", "Node.js", "MongoDB", "TypeScript", "AWS"].map(t => (
                <div key={t} className="h3-line h3-indent2"><span className="h3-str">"{t}"</span><span className="h3-comma">,</span></div>
              ))}
              <div className="h3-line h3-indent"><span className="h3-bracket">]</span><span className="h3-comma">,</span></div>
              <div className="h3-line h3-indent"><span className="h3-key">savedPerMonth</span><span className="h3-op">:</span> <span className="h3-str">"₹59,500"</span><span className="h3-comma">,</span></div>
              <div className="h3-line h3-indent"><span className="h3-key">available</span><span className="h3-op">:</span> <span className="h3-bool">true</span><span className="h3-comma">,</span></div>
              <div className="h3-line h3-indent"><span className="h3-key">openTo</span><span className="h3-op">:</span> <span className="h3-bracket">[</span></div>
              {["Full-time", "Remote", "High-paying roles"].map(t => (
                <div key={t} className="h3-line h3-indent2"><span className="h3-str">"{t}"</span><span className="h3-comma">,</span></div>
              ))}
              <div className="h3-line h3-indent"><span className="h3-bracket">]</span></div>
              <div className="h3-line"><span className="h3-bracket">{"}"}</span></div>
              <div className="h3-line h3-cursor-line">
                <span className="h3-comment">// Ready to ship. Let's build.</span>
                <span className="h3-caret" />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Identity + CTA */}
        <div className="hero3-right">
          <div className="hero3-badge">
            <span className="hero3-badge-dot" />
            AVAILABLE NOW
          </div>

          <div className="hero3-name-block">
            <div className="hero3-fname">Vinoth</div>
            <div className="hero3-lname">kumar</div>
          </div>

          <div className="hero3-role-tag">
            {"{  Full Stack MERN Developer  }"}
          </div>

          <div className="hero3-stats-grid">
            {stats.map(s => (
              <div key={s.label} className="hero3-stat-box">
                <div className="hero3-stat-num">{s.value}</div>
                <div className="hero3-stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="hero3-ctas">
            <a
              href="#projects"
              onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
              className="hero3-btn-primary"
            >
              VIEW PROJECTS <ArrowRight size={17} />
            </a>
            <div className="hero3-social-row">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hero3-social">
                <Github size={18} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hero3-social">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="hero3-location">
            <MapPin size={13} />
            <span>Tenkasi, Tamil Nadu, India</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero3;
