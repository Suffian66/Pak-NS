
import React from "react";

const features = [
  {
    number: "01",
    title: "International Standards",
    text: "Training aligned with recognized industry standards.",
  },
  {
    number: "02",
    title: "Expert Learning",
    text: "Develop practical knowledge and professional skills.",
  },
  {
    number: "03",
    title: "Career Growth",
    text: "Strengthen your expertise and credentials.",
  },
];

export default function PECBSection() {
  return (
    <section className="pecb-section">
      <div className="pecb-pattern"></div>

      <div className="pecb-container">

        <div className="pecb-heading">
          <span className="pecb-eyebrow">
            PROFESSIONAL DEVELOPMENT
          </span>

          <h2>
            PECB Authorized <span>Trainings</span>
          </h2>

          <p>
            Empowering professionals with internationally
            recognized training and certification pathways.
          </p>
        </div>

        <div className="pecb-main">

          <div className="pecb-logo-box">
            <img
              src="/images/PECB.png"
              alt="PECB Logo"
            />
            {/* <span>AUTHORIZED TRAINING</span> */}
          </div>

          <div className="pecb-divider"></div>

          <div className="pecb-features">
            {features.map((item) => (
              <div className="pecb-feature" key={item.number}>
                <span className="pecb-number">
                  {item.number}
                </span>

                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <a
            href="/services/pecb-training"
            className="pecb-button"
          >
            Explore Programs <span>↗</span>
          </a>

        </div>

      </div>
    </section>
  );
}
