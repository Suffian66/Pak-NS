
import React from "react";

const trustItems = [
  {
    number: "01",
    title: "Strategic IT Advisory",
    description: "Technology aligned with business objectives.",
    icon: (
      <>
        <path d="M12 20V10M18 20V4M6 20v-4" />
        <path d="m4 11 7-5 5 2 6-5" />
        <circle cx="22" cy="3" r="1.5" />
      </>
    ),
  },
  {
    number: "02",
    title: "Enterprise Technology",
    description: "Scalable systems and intelligent infrastructure.",
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M9 7h6M9 11h6M9 15h2" />
        <path d="M17 15h5M19.5 12.5v5" />
      </>
    ),
  },
  {
    number: "03",
    title: "Governance & Security",
    description: "Resilience, compliance and risk management.",
    icon: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    number: "04",
    title: "Professional Training",
    description: "Building skills for a technology-driven future.",
    icon: (
      <>
        <path d="m2 10 10-5 10 5-10 5-10-5Z" />
        <path d="M6 12v5c4 3 8 3 12 0v-5" />
        <path d="M22 10v6" />
      </>
    ),
  },
];

const TrustStrip = () => {
  return (
    <section className="pakns-trust">
      <div className="pakns-trust-container">

        <div className="trust-heading">
          <span className="trust-kicker">
            <span className="trust-kicker-line"></span>
            THE PAKNS ADVANTAGE
          </span>

          <h2>
            Built on <span>Expertise.</span>
            <br />
            Driven by <span>Trust.</span>
          </h2>
        </div>

        <div className="trust-items">
          {trustItems.map((item) => (
            <div className="trust-item" key={item.number}>

              <div className="trust-item-top">
                <span className="trust-number">{item.number}</span>
                <span className="trust-item-line"></span>
              </div>

              <div className="trust-icon-wrap">
                <div className="trust-icon-glow"></div>

                <div className="trust-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {item.icon}
                  </svg>
                </div>

                <span className="trust-icon-orbit"></span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="trust-item-bottom">
                <span></span>
                <span className="trust-bottom-line"></span>
              </div>

            </div>
          ))}
        </div>

        <div className="trust-decoration trust-decoration-one"></div>
        <div className="trust-decoration trust-decoration-two"></div>

      </div>
    </section>
  );
};

export default TrustStrip;
