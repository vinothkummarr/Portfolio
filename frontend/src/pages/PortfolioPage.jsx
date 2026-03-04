import React, { useEffect } from "react";
import Navbar from "../components/portfolio/Navbar";
import Hero from "../components/portfolio/Hero";
import Hero2 from "../components/portfolio/Hero2";
import Hero3 from "../components/portfolio/Hero3";
import Hero4 from "../components/portfolio/Hero4";
import Hero5 from "../components/portfolio/Hero5";
import Hero6 from "../components/portfolio/Hero6";
import Hero7 from "../components/portfolio/Hero7";
import TechMarquee from "../components/portfolio/TechMarquee";
import Skills from "../components/portfolio/Skills";
import Experience from "../components/portfolio/Experience";
import Projects from "../components/portfolio/Projects";
import Contact from "../components/portfolio/Contact";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { personalInfo } from "../data/mock";

/* Label banner shown above each hero option */
const OptionLabel = ({ number, desc }) => (
  <div className="hero-option-label">
    <div className="hero-option-label-inner">
      <span className="hero-option-num">Option {number}</span>
      <span className="hero-option-sep">·</span>
      <span className="hero-option-desc">{desc}</span>
    </div>
  </div>
);

const PortfolioPage = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.07 }
    );
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-root">
      <Navbar />
      <main>

        {/* ── OPTION 1 (current) ── */}
        <OptionLabel number="1" desc="Split layout — Poster name left, floating cards right" />
        <div id="hero"><Hero /></div>

        {/* ── OPTION 2 ── */}
        <OptionLabel number="2" desc="Centered editorial — Full-width display name + typewriter + stats row" />
        <Hero2 />

        {/* ── OPTION 3 ── */}
        <OptionLabel number="3" desc="Developer terminal — Code editor left, identity + stats right" />
        <Hero3 />

        {/* ── OPTION 4 ── */}
        <OptionLabel number="4" desc="Bento grid — Name + stats grid top, bio + tech stack + savings card bottom" />
        <Hero4 />

        {/* ── OPTION 5 ── */}
        <OptionLabel number="5" desc="Ghost Typography — Giant outline name fills viewport, minimal content floats over it" />
        <Hero5 />

        {/* ── OPTION 6 ── */}
        <OptionLabel number="6" desc="Brutalist Grid — Hard black & yellow geometric, construction-site boldness" />
        <Hero6 />

        {/* ── OPTION 7 ── */}
        <OptionLabel number="7" desc="Cinematic Orbit — Spotlight stage, tech logos orbit center card, mouse parallax" />
        <Hero7 />

        {/* ── REST OF PORTFOLIO ── */}
        <TechMarquee />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="portfolio-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-name">{personalInfo.name}</span>
            <span className="footer-title">{personalInfo.title}</span>
          </div>
          <div className="footer-links">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="footer-icon-link">
              <Github size={18} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="footer-icon-link">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="footer-icon-link">
              <Mail size={18} />
            </a>
          </div>
        </div>
        <div className="footer-copy">
          Built with{" "}
          <Heart size={12} className="inline" style={{ color: "#f5c518", fill: "#f5c518", verticalAlign: "middle" }} />{" "}
          by {personalInfo.name} &copy; 2025
        </div>
      </footer>
    </div>
  );
};

export default PortfolioPage;
