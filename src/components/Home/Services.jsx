
import React, { useState } from "react";

const services = [
  {
    id: "01",
    title: "IT Advisory & Governance",
    description:
      "Strategic IT leadership, vCISO services, technology planning and governance frameworks aligned with your business objectives.",
    position: "service-top-left",
  },
  {
    id: "02",
    title: "Infrastructure & Networks",
    description:
      "Reliable IT infrastructure, network implementation, cloud solutions and technology environments built to scale.",
    position: "service-middle-left",
  },
  {
    id: "03",
    title: "Cybersecurity & Assurance",
    description:
      "Security assessments, technical assurance, network protection and practical risk management.",
    position: "service-bottom-left",
  },
  {
    id: "04",
    title: "Enterprise Management Systems",
    description:
      "Purpose-driven automobile and inventory management systems that improve operational control and visibility.",
    position: "service-top-right",
  },
  {
    id: "05",
    title: "Business Continuity",
    description:
      "BCMS implementation, audits and resilience planning to help organizations prepare for disruption.",
    position: "service-middle-right",
  },
  {
    id: "06",
    title: "Professional Training",
    description:
      "Corporate and professional training that develops practical skills, technical confidence and organizational capability.",
    position: "service-bottom-right",
  },
];

const NetworkHub = () => (
  <div className="pakns-hub">
    <div className="pakns-hub-grid" />

    <svg
      className="pakns-hub-connections"
      viewBox="0 0 600 500"
      fill="none"
      aria-hidden="true"
    >
      <path d="M300 250 L110 100 L300 35 L490 100 L300 250Z" />
      <path d="M110 100 L110 365 L300 465 L490 365 L490 100" />
      <path d="M300 35 L300 250 L300 465" />
      <path d="M110 365 L300 250 L490 365" />
      <path d="M110 100 L490 365" />
      <path d="M490 100 L110 365" />
      <path d="M300 250 L300 35" />
    </svg>

    <div className="pakns-hub-orbit orbit-one" />
    <div className="pakns-hub-orbit orbit-two" />

    <div className="pakns-hub-core">
      <div className="pakns-core-ring ring-one" />
      <div className="pakns-core-ring ring-two" />

      <div className="pakns-core-icon">
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M32 5 54 17.5V46L32 59 10 46V17.5L32 5Z" />
          <path d="M20 24H44V40H20V24Z" />
          <path d="M26 18V24M38 18V24M26 40V46M38 40V46" />
          <path d="M26 30H38M26 35H34" />
        </svg>
      </div>

      <span className="pakns-core-label">PAKNS</span>
      <span className="pakns-core-subtitle">TECHNOLOGY HUB</span>
    </div>

    <span className="pakns-hub-node node-one" />
    <span className="pakns-hub-node node-two" />
    <span className="pakns-hub-node node-three" />
    <span className="pakns-hub-node node-four" />
  </div>
);

const OurServices = () => {
  const [activeService, setActiveService] = useState(null);

  const toggleService = (id) => {
    setActiveService((current) => (current === id ? null : id));
  };

  return (
    <section className="pakns-services" id="services">
      <div className="pakns-services-container">
        <div className="pakns-services-intro">
          <span className="pakns-services-eyebrow">
            <span />
            OUR SERVICES
          </span>

          <h2>
            Technology Solutions
            <span> Built Around Your Business.</span>
          </h2>

          <p>
            From strategic IT advisory and cybersecurity to enterprise
            systems and professional training, we help organizations
            build secure, resilient and technology-driven operations.
          </p>

          <a href="/services" className="pakns-services-cta">
            Explore All Services
            <span>↗</span>
          </a>

          <div className="pakns-services-note">
            <span className="note-line" />
            <span>STRATEGY. SECURITY. TRANSFORMATION.</span>
          </div>
        </div>

        <div className="pakns-services-visual">
          <NetworkHub />

          {services.map((service) => {
            const isActive = activeService === service.id;

            return (
              <div
                key={service.id}
                className={`pakns-service-panel ${service.position} ${
                  isActive ? "is-active" : ""
                }`}
              >
                <button
                  type="button"
                  className="pakns-service-trigger"
                  onClick={() => toggleService(service.id)}
                  aria-expanded={isActive}
                >
                  <span className="pakns-service-number">
                    {service.id}
                  </span>

                  <span className="pakns-service-title">
                    {service.title}
                  </span>

                  <span className="pakns-service-plus">
                    {isActive ? "−" : "+"}
                  </span>
                </button>

                <div className="pakns-service-details">
                  <p>{service.description}</p>
                  <a href="/services">
                    Discover service <span>→</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
