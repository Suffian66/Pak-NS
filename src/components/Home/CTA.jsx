
import React from "react";

const HomeCTA = ({
  eyebrow = "READY TO MOVE FORWARD?",
  title = "Let's Build a Secure and Resilient Future",
  description = "Let's turn your business challenges into opportunities through strategic consultancy, innovative technology, and professional expertise.",
  primaryText = "Start a Conversation",
  primaryHref = "/contact",
  secondaryText = "Explore Our Services",
  secondaryHref = "/services",
}) => {

  return (
    <section className="pakns-cta">
      <div className="cta-background-glow" />
      <div className="cta-grid-pattern" />

      <div className="cta-container">
        <div className="cta-content">
          <div className="cta-eyebrow">
            <span className="cta-eyebrow-dot" />
            {eyebrow}
          </div>

          <h2>
            {title}
            {/* <br /> */}
            {/* What's <span>Next.</span> */}
          </h2>

          <p className="cta-description">
            {description}
          </p>

          <div className="cta-actions">
            <a href="/contact" className="cta-primary-btn">
              {primaryText}
              <span className="cta-btn-arrow">↗</span>
            </a>

            <a href="/services" className="cta-secondary-btn">
              {secondaryText}
              <span>→</span>
            </a>
          </div>

          <div className="cta-footnote">
            <span className="cta-footnote-line" />
            STRATEGY · CYBERSECURITY · RESILIENCE · INNOVATION
          </div>
        </div>

        <div className="cta-visual">
          <div className="cta-orbit orbit-one" />
          <div className="cta-orbit orbit-two" />
          <div className="cta-orbit orbit-three" />

          <div className="cta-visual-core">
            <div className="cta-core-inner">
              <svg viewBox="0 0 100 100" fill="none">
                <path
                  d="M50 8L83 27V65L50 85L17 65V27L50 8Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M50 8V47M17 27L50 47L83 27M50 47V85"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M17 65L50 47L83 65"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <circle cx="50" cy="47" r="5" fill="currentColor" />
                <circle cx="50" cy="8" r="3" fill="currentColor" />
                <circle cx="17" cy="27" r="3" fill="currentColor" />
                <circle cx="83" cy="27" r="3" fill="currentColor" />
              </svg>
            </div>
          </div>

          <div className="cta-floating-card cta-card-top">
            <span className="cta-card-icon">✳</span>
            <div>
              <strong>PLANNING</strong>
              <small>Think ahead</small>
            </div>
          </div>

          <div className="cta-floating-card cta-card-bottom">
            <span className="cta-card-icon">⌘</span>
            <div>
              <strong>IMPLEMENTATION</strong>
              <small>Move forward</small>
            </div>
          </div>

          <span className="cta-visual-label">Empowering Organizations. Enabling Progress.</span>
        </div>
      </div>

      <div className="cta-bottom-line" />
    </section>
  );
}

export default HomeCTA;
