import React, { useState } from "react";
import { skillCategories } from "../../data/mock";

const InitialsBadge = ({ initials, color }) => (
  <div
    className="skill-logo-initials"
    style={{ color, border: `1.5px solid ${color}40`, background: `${color}12` }}
  >
    {initials}
  </div>
);

const SkillLogo = ({ name, icon, color, initials }) => {
  const [imgError, setImgError] = useState(false);

  if (!icon || imgError) {
    return <InitialsBadge initials={initials || name.slice(0, 2).toUpperCase()} color={color} />;
  }

  return (
    <img
      src={icon}
      alt={name}
      className="skill-logo-img"
      style={{ filter: name === "Express.js" || name === "GitHub" ? "brightness(10)" : "none" }}
      onError={() => setImgError(true)}
    />
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const displayCategories = activeCategory
    ? skillCategories.filter((c) => c.category === activeCategory)
    : skillCategories;

  return (
    <section id="skills" className="section skills-section">
      <div className="section-container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-tag">Technical Expertise</span>
          <h2 className="section-title">
            Skills &amp; <span className="text-accent">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Proficient across the full MERN stack with hands-on AWS cloud and DevOps experience.
          </p>
        </div>

        {/* Category filter tabs */}
        <div className="skills-tabs reveal">
          <button
            className={`skills-tab ${activeCategory === null ? "active" : ""}`}
            onClick={() => setActiveCategory(null)}
          >
            All
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.category}
              className={`skills-tab ${activeCategory === cat.category ? "active" : ""}`}
              onClick={() => setActiveCategory(cat.category === activeCategory ? null : cat.category)}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Skills grid by category */}
        <div className="skills-categories-wrap">
          {displayCategories.map((cat) => (
            <div key={cat.category} className="skills-category-block reveal">
              <div className="skills-category-label">
                <span className="skills-cat-name">{cat.category}</span>
                <span className="skills-cat-count">{cat.items.length} skills</span>
              </div>
              <div className="skills-logo-grid">
                {cat.items.map((skill) => (
                  <div key={skill.name} className="skill-logo-card" title={skill.name}>
                    <div className="skill-logo-wrap">
                      <SkillLogo {...skill} />
                    </div>
                    <span className="skill-logo-label">{skill.name}</span>
                    <div
                      className="skill-logo-glow"
                      style={{ background: skill.color }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
