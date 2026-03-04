import React from "react";
import { marqueeItems } from "../../data/mock";

const MarqueeTrack = ({ items, reverse }) => (
  <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
    {[...items, ...items].map((item, i) => (
      <span key={i} className="marquee-item">
        <span className="marquee-text">{item.toUpperCase()}</span>
        <span className="marquee-dot">◆</span>
      </span>
    ))}
  </div>
);

const TechMarquee = () => {
  return (
    <div className="marquee-section">
      <div className="marquee-line-top" />
      <div className="marquee-wrap">
        <MarqueeTrack items={marqueeItems} reverse={false} />
      </div>
      <div className="marquee-line-bottom" />
    </div>
  );
};

export default TechMarquee;
