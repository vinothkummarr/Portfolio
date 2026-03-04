import React, { useEffect, useRef, useState } from "react";
import { Monitor, Server, Database, Cloud, TestTube2 } from "lucide-react";
import { skills } from "../../data/mock";

const iconMap = {
  Monitor,
  Server,
  Database,
  Cloud,
  TestTube2,
};

const SkillBar = ({ name, level, color, animate }) => (
  <div className="skill-bar-wrap">
    <div className="skill-bar-header">
      <span className="skill-bar-name">{name}</span>
      <span className="skill-bar-pct" style={{ color }}>{level}%</span>
    </div>
    <div className="skill-bar-track">
      <div
        className="skill-bar-fill"
        style={{
          width: animate ? `${level}%` : "0%",
          background: `linear-gradient(90deg, ${color}99, ${color})`,
          transition: "width 1.1s cubic-bezier(0.4,0,0.2,1)",
        }}
      />
    </div>
  </div>
);

const SkillCategory = ({ category, icon, color, items }) => {
  const ref = useRef(null);
  const [animate, setAnimate] = useState(false);
  const Icon = iconMap[icon] || Monitor;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimate(true), 200);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="skill-card reveal">
      <div className="skill-card-header">
        <div className="skill-card-icon" style={{ color, background: `${color}18` }}>
          <Icon size={22} />
        </div>
        <h3 className="skill-card-title">{category}</h3>
      </div>
      <div className="skill-bars">
        {items.map((item) => (
          <SkillBar key={item.name} {...item} color={color} animate={animate} />
        ))}
      </div>
    </div>
  );
};

const techBadges = [
  "React", "TypeScript", "JavaScript", "Node.js", "Express.js",
  "MongoDB", "Mongoose", "Tailwind CSS", "Redux Toolkit", "REST APIs",
  "JWT", "RBAC", "AWS EC2", "AWS S3", "AWS Lambda", "CloudWatch",
  "Route 53", "Amplify", "Cognito", "API Gateway", "Jest", "Vitest",
  "Postman", "Git", "GitHub", "HTML5", "CSS3",
];

const Skills = () => {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-container">
        <div className="section-header reveal">
          <span className="section-tag">Technical Expertise</span>
          <h2 className="section-title">
            Skills & <span className="text-accent">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Proficient across the full MERN stack with hands-on experience in cloud infrastructure and DevOps.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((cat) => (
            <SkillCategory key={cat.category} {...cat} />
          ))}
        </div>

        {/* Tech Badges */}
        <div className="tech-badges-section reveal">
          <h3 className="tech-badges-title">All Technologies</h3>
          <div className="tech-badges-wrap">
            {techBadges.map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
