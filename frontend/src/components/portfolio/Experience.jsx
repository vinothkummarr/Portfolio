import React from "react";
import {
  Briefcase,
  CheckCircle2,
  TrendingDown,
  Layers,
  Zap,
  Clock,
  GraduationCap,
  Calendar,
} from "lucide-react";
import { experience, achievements, education } from "../../data/mock";

const achievementIconMap = {
  TrendingDown,
  Layers,
  Zap,
  Clock,
};

const Experience = () => {
  return (
    <section id="experience" className="section experience-section">
      <div className="section-container">
        {/* Work Experience */}
        <div className="section-header reveal">
          <span className="section-tag">Career</span>
          <h2 className="section-title">
            Work <span className="text-accent">Experience</span>
          </h2>
        </div>

        <div className="exp-timeline">
          {experience.map((exp) => (
            <div key={exp.id} className="exp-card reveal">
              <div className="exp-card-left">
                <div className="exp-icon-wrap">
                  <Briefcase size={22} />
                </div>
                <div className="exp-line" />
              </div>
              <div className="exp-card-right">
                <div className="exp-meta">
                  <span className="exp-type-badge">{exp.type}</span>
                  <span className="exp-duration">
                    <Calendar size={13} />
                    {exp.period}
                  </span>
                </div>
                <h3 className="exp-role">{exp.role}</h3>
                <div className="exp-company">{exp.company}</div>
                <ul className="exp-highlights">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="exp-highlight-item">
                      <CheckCircle2 size={15} className="exp-check" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="section-header reveal" style={{ marginTop: "5rem" }}>
          <span className="section-tag">Impact</span>
          <h2 className="section-title">
            Tools, Automation &{" "}
            <span className="text-accent">Cost Optimization</span>
          </h2>
          <p className="section-subtitle">
            Real impact delivered through engineering — cost savings, automation, and efficiency improvements.
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((ach) => {
            const Icon = achievementIconMap[ach.icon] || Zap;
            return (
              <div key={ach.id} className="ach-card reveal">
                <div className="ach-card-top">
                  <div className="ach-icon" style={{ color: ach.color, background: `${ach.color}18` }}>
                    <Icon size={24} />
                  </div>
                  <div className="ach-metric" style={{ color: ach.color }}>
                    {ach.metric}
                  </div>
                </div>
                <h3 className="ach-title">{ach.title}</h3>
                <p className="ach-desc">{ach.description}</p>
                <div className="ach-highlight" style={{ borderColor: `${ach.color}40`, background: `${ach.color}10` }}>
                  <span style={{ color: ach.color }}>✦</span>
                  <span>{ach.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Education */}
        <div className="section-header reveal" style={{ marginTop: "5rem" }}>
          <span className="section-tag">Academic Background</span>
          <h2 className="section-title">
            <span className="text-accent">Education</span>
          </h2>
        </div>

        <div className="edu-cards reveal">
          {education.map((edu, i) => (
            <div key={i} className="edu-card">
              <div className="edu-icon">
                <GraduationCap size={28} />
              </div>
              <div className="edu-info">
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-field">{edu.field}</p>
                <p className="edu-inst">{edu.institution}</p>
                <p className="edu-loc">{edu.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
