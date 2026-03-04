import React, { useEffect, useRef, useState } from "react";
import {
  Briefcase, CheckCircle2, Calendar, GraduationCap,
  TrendingDown, Layers, Zap, Clock, ArrowRight, IndianRupee,
} from "lucide-react";
import { experience, education } from "../../data/mock";

/* ============ ANIMATED COUNT-UP ============ */
const CountUp = ({ end, prefix = "", suffix = "", duration = 2200, decimals = 0 }) => {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let startTime = null;
          const step = (ts) => {
            if (!startTime) startTime = ts;
            const progress = Math.min((ts - startTime) / duration, 1);
            // easeOutQuart
            const eased = 1 - Math.pow(1 - progress, 4);
            setValue(parseFloat((eased * end).toFixed(decimals)));
            if (progress < 1) requestAnimationFrame(step);
            else setValue(end);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, decimals]);

  const display = decimals > 0
    ? value.toFixed(decimals)
    : Math.floor(value).toLocaleString("en-IN");

  return <span ref={ref}>{prefix}{display}{suffix}</span>;
};

/* ============ AWS COST REDUCTION BAR ============ */
const CostBar = ({ label, before, after, currency = "₹" }) => {
  const ref = useRef(null);
  const [animate, setAnimate] = useState(false);
  const pct = Math.round((after / before) * 100);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTimeout(() => setAnimate(true), 300); } },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="cost-bar-wrap">
      <div className="cost-bar-labels">
        <span className="cost-bar-label-name">{label}</span>
        <div className="cost-bar-amounts">
          <span className="cost-bar-before">{currency}{before.toLocaleString("en-IN")}</span>
          <ArrowRight size={14} className="cost-bar-arrow" />
          <span className="cost-bar-after">{currency}{after.toLocaleString("en-IN")}</span>
          <span className="cost-bar-saved">–{100 - pct}%</span>
        </div>
      </div>
      <div className="cost-bar-track">
        <div
          className="cost-bar-fill cost-bar-before-fill"
          style={{ width: animate ? "100%" : "0%" }}
        />
        <div
          className="cost-bar-fill cost-bar-after-fill"
          style={{ width: animate ? `${pct}%` : "0%" }}
        />
      </div>
    </div>
  );
};

/* ============ IMPACT CARDS ============ */
const impactItems = [
  {
    icon: TrendingDown,
    title: "AWS Cloud Cost",
    before: 97000,
    after: 52000,
    saved: 45000,
    label: "Monthly savings",
    tag: "AWS Optimization",
    desc: "Analyzed infra across multiple accounts — EC2 scheduling, storage cleanup, right-sizing.",
    color: "#f5c518",
  },
  {
    icon: Layers,
    title: "Jira Replacement",
    before: 8500,
    after: 0,
    saved: 8500,
    label: "Per month",
    tag: "Internal Tool",
    desc: "Built custom task manager integrated with MS Teams Planner — zero duplicate updates.",
    color: "#f5c518",
  },
  {
    icon: Zap,
    title: "GCP → AWS Lambda",
    before: 6000,
    after: 0,
    saved: 6000,
    label: "Per month",
    tag: "Serverless Migration",
    desc: "Moved Teams presence tracking to serverless cron on AWS Lambda — made it cost-free.",
    color: "#f5c518",
  },
  {
    icon: Clock,
    title: "Biometric Automation",
    before: null,
    after: null,
    saved: null,
    label: "Days → Minutes",
    tag: "Automation",
    desc: "Work-hour calculation from punch data auto-exported to Excel — days of manual work gone.",
    color: "#f5c518",
    timeMetric: true,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section experience-section">
      <div className="section-container">

        {/* ── Work Experience ── */}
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
                <div className="exp-icon-wrap"><Briefcase size={22} /></div>
                <div className="exp-line" />
              </div>
              <div className="exp-card-right">
                <div className="exp-meta">
                  <span className="exp-type-badge">{exp.type}</span>
                  <span className="exp-duration"><Calendar size={13} />{exp.period}</span>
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

        {/* ── IMPACT / COST OPTIMIZATION ── */}
        <div className="impact-section">
          {/* Section bg flare */}
          <div className="impact-bg-flare" />

          <div className="section-header reveal" style={{ position: "relative", zIndex: 2 }}>
            <span className="section-tag">Proven ROI</span>
            <h2 className="section-title">
              Cost Optimization &amp; <span className="text-accent">Impact</span>
            </h2>
            <p className="section-subtitle">
              Real business value delivered — not just code shipped.
            </p>
          </div>

          {/* ── BIG HERO METRIC ── */}
          <div className="impact-hero-metric reveal">
            <div className="impact-hero-inner">
              <div className="impact-hero-label">TOTAL MONTHLY SAVINGS DELIVERED</div>
              <div className="impact-hero-number">
                <IndianRupee size={36} className="impact-rupee-icon" />
                <CountUp end={59500} duration={2500} />
                <span className="impact-hero-unit">/mo</span>
              </div>
              <div className="impact-hero-sub">Across AWS infrastructure, SaaS replacement &amp; automation</div>
            </div>
          </div>

          {/* ── AWS COST REDUCTION VISUAL ── */}
          <div className="impact-aws-card reveal">
            <div className="impact-aws-header">
              <div className="impact-aws-tag">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg"
                  alt="AWS" className="impact-aws-logo"
                />
                AWS Infrastructure Optimization
              </div>
              <div className="impact-aws-badge">46% cost reduction</div>
            </div>

            <div className="impact-aws-numbers">
              <div className="impact-aws-num impact-before">
                <span className="impact-num-label">BEFORE</span>
                <span className="impact-num-value impact-num-red">
                  ₹<CountUp end={97000} duration={2000} />
                </span>
                <span className="impact-num-period">per month</span>
              </div>
              <div className="impact-aws-arrow">
                <div className="impact-arrow-line" />
                <div className="impact-arrow-saved">
                  <span>SAVED</span>
                  <strong>₹<CountUp end={45000} duration={2200} /></strong>
                </div>
                <div className="impact-arrow-line" />
              </div>
              <div className="impact-aws-num impact-after">
                <span className="impact-num-label">AFTER</span>
                <span className="impact-num-value impact-num-green">
                  ₹<CountUp end={52000} duration={2000} />
                </span>
                <span className="impact-num-period">per month</span>
              </div>
            </div>

            <div className="impact-aws-bars">
              <CostBar label="Total AWS Infra" before={97000} after={52000} />
            </div>
          </div>

          {/* ── INDIVIDUAL IMPACT CARDS ── */}
          <div className="impact-cards-grid">
            {impactItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="impact-card reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="impact-card-top">
                    <div className="impact-card-icon">
                      <Icon size={22} />
                    </div>
                    <span className="impact-card-tag">{item.tag}</span>
                  </div>

                  <h3 className="impact-card-title">{item.title}</h3>

                  <div className="impact-card-metric">
                    {item.timeMetric ? (
                      <span className="impact-card-time">Days → Minutes</span>
                    ) : (
                      <>
                        <span className="impact-card-saved-label">SAVED</span>
                        <span className="impact-card-saved-val">
                          ₹<CountUp end={item.saved} duration={1800} />
                        </span>
                        <span className="impact-card-saved-period">{item.label}</span>
                      </>
                    )}
                  </div>

                  <p className="impact-card-desc">{item.desc}</p>

                  <div className="impact-card-bar">
                    <div className="impact-card-bar-fill" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Education ── */}
        <div className="section-header reveal" style={{ marginTop: "5rem" }}>
          <span className="section-tag">Academic Background</span>
          <h2 className="section-title"><span className="text-accent">Education</span></h2>
        </div>

        <div className="edu-cards reveal">
          {education.map((edu, i) => (
            <div key={i} className="edu-card">
              <div className="edu-icon"><GraduationCap size={28} /></div>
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
