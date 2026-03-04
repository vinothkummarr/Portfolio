import React, { useEffect } from "react";
import Navbar from "../components/portfolio/Navbar";
import Hero from "../components/portfolio/Hero";
import TechMarquee from "../components/portfolio/TechMarquee";
import Skills from "../components/portfolio/Skills";
import Experience from "../components/portfolio/Experience";
import Projects from "../components/portfolio/Projects";
import Contact from "../components/portfolio/Contact";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { personalInfo } from "../data/mock";

const PortfolioPage = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.07 }
    );
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-root">
      <Navbar />
      <main>
        <Hero />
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
          <span>
            Built with{" "}
            <Heart size={12} className="inline" style={{ color: "#f5c518", fill: "#f5c518", verticalAlign: "middle" }} />{" "}
            by {personalInfo.name} &copy; 2025
          </span>
        </div>
      </footer>
    </div>
  );
};

export default PortfolioPage;
