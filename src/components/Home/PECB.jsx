
import React, { useEffect, useRef } from "react";

const features = [
  {
    number: "01",
    title: "International Standards",
    text: "Training aligned with globally recognized industry standards.",
  },
  {
    number: "02",
    title: "Expert-Led Learning",
    text: "Build practical knowledge with experienced professionals.",
  },
  {
    number: "03",
    title: "Professional Growth",
    text: "Advance your career with recognized certifications.",
  },
];

export default function PECBSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("pecb-visible");
          observer.unobserve(section);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="pecb-section" id="training" ref={sectionRef}>
      <div className="pecb-bg-grid" />
      <div className="pecb-glow pecb-glow-one" />
      <div className="pecb-glow pecb-glow-two" />

      <div className="pecb-container">
        <div className="pecb-heading">
          <span className="pecb-eyebrow">
            <span className="pecb-eyebrow-line" />
            PROFESSIONAL DEVELOPMENT
            <span className="pecb-eyebrow-line" />
          </span>

          <h2>
            Learn. Lead. <span>Get Certified.</span>
          </h2>

          <p>
            Advance your professional journey through internationally
            recognized training and certification programs.
          </p>
        </div>

        <div className="pecb-showcase">
          <div className="pecb-spotlight" />

          <div className="pecb-connection pecb-connection-left" />
          <div className="pecb-connection pecb-connection-right" />

          <div className="pecb-logo-wrap">
            <div className="pecb-logo-card">
              <div className="pecb-light-sweep" />
              <img src="/images/PECB-black.png" alt="PECB Logo" />
            </div>

            <span className="pecb-logo-caption">
              AUTHORIZED TRAINING & CERTIFICATION
            </span>
          </div>

          <div className="pecb-side-label pecb-side-left">
            <span className="pecb-side-icon">✦</span>
            GLOBAL STANDARDS
          </div>

          <div className="pecb-side-label pecb-side-right">
            <span className="pecb-side-icon">✧</span>
            PROFESSIONAL EXCELLENCE
          </div>
        </div>

        <div className="pecb-features">
          {features.map((item) => (
            <div className="pecb-feature" key={item.number}>
              <span className="pecb-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <span className="pecb-feature-arrow">↗</span>
            </div>
          ))}
        </div>

        <div className="pecb-bottom">
          <div className="pecb-bottom-text">
            <span className="pecb-bottom-line" />
            <span>BUILD EXPERTISE. CREATE IMPACT.</span>
          </div>

          <a href="/services/pecb-training" className="pecb-button">
            Explore Training Programs
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
