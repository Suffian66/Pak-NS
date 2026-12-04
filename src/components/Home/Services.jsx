
import React, { useState } from "react";

const services = [
  {
    id: "01",
    title: "Advisory & Managed Services",
    shortTitle: "Advisory & Managed Services",
    category: "STRATEGY & LEADERSHIP",
    description:
      "Strategic IT leadership, vCISO services, technology planning and governance frameworks aligned with your business objectives.",
    // detail:
    //   "Bring clarity and direction to your technology decisions. We help organizations align IT strategy, leadership and governance with their wider business objectives.",
    points: [
      "Governance Risk & Compliance",
      "Business Continuity, Cyber Resilience (IT & OT)",
      "vCISO and relevant Security Program",
    ],
    image:"/images/services-advisory.jpg",
    alt: "Advisory & Managed Services",
  },
  {
    id: "02",
    title: "Cybersecurity",
    shortTitle: "Cybersecurity",
    category: "CONNECTED TECHNOLOGY",
    description:
      "Reliable IT infrastructure, network implementation, cloud solutions and technology environments built to scale.",
    // detail:
    //   "Build a dependable technology foundation with infrastructure, network and cloud solutions designed around your organization's operational needs.",
    points: [
      "Security Assurance (VA/PT)",
      "System Integration (SIEM, SOAR, DLP, EDR, and More",
    ],
    image: "/images/services-cybersecurity.jpg",
    alt: "Cyber Security Services",
  },
  {
    id: "03",
    title: "IT Infrastructure",
    shortTitle: "IT Infrastructure",
    category: "SECURITY & PROTECTION",
    // description:
    //   "Security assessments, technical assurance, network protection and practical risk management.",
    // detail:
    //   "Strengthen your security posture through practical assessments, technical assurance and risk management that help protect critical business environments.",
    points: [
      "Virtualization & Cloud Services",
      "Technology Disruption (Disaster Recovery)",
      "Network Security",
    ],
    image: "/images/services-infrastructure.png",
    alt: "IT Infrastructure",
  },
  {
    id: "04",
    title: "Digital Transformation",
    shortTitle: "Digital Transformation",
    category: "BUSINESS APPLICATIONS",
    // description:
    //   "Purpose-driven automobile and inventory management systems that improve operational control and visibility.",
    // detail:
    //   "Improve day-to-day operational visibility with purpose-driven automobile and inventory management systems built around business processes.",
    points: [
      "Migration from Lagacy to Cloud",
      "Enterprise Resource Planning (ERP) Implementation",
      "Business Application & Security Solutions",
    ],
    image: "/images/services-digital.jpg",
    alt: "Digital Transformation",
  },
  {
    id: "05",
    title: "Professional Development",
    shortTitle: "Professional Development",
    category: "RESILIENCE & READINESS",
    // description:
    //   "BCMS implementation, audits and resilience planning to help organizations prepare for disruption.",
    // detail:
    //   "Prepare your organization for uncertainty through business continuity management systems, audits and structured resilience planning.",
    points: [
      "Awareness Programs",
      "Professional Training (Accredited Trainers)",
      "Professional Certification Programs",
    ],
    image: "/images/services-professional.jpg",
    alt: "Professional Development",
  },
];

const OurServices = () => {
  const [activeService, setActiveService] = useState("01");

  const selectedService = services.find(
    (service) => service.id === activeService
  );

  return (
    <section className="pakns-services" id="services">
      <div className="pakns-services-container">

        {/* LEFT INTRODUCTION */}
        <div className="pakns-services-intro">
          <span className="pakns-services-eyebrow">
            <span />
            OUR SERVICES
          </span>

          <h2>
            Expertise That Drives
            <span> Business Forward</span>
          </h2>

          <p>
            At PakNS, we deliver tailored consultancy, technology, and
            professional training services to help organizations strengthen
            security, manage risks, improve operational resilience, and embrace
            digital transformation. We combine industry expertise with
            practical solutions to support your business goals.
          </p>

          <a href="/services" className="pakns-services-cta">
            Explore All Services
            <span>↗</span>
          </a>

          <div className="pakns-services-note">
            <span className="note-line" />
            <span>STRATEGY TO COMPLETE TRANSFORMATION</span>
          </div>
        </div>

        {/* RIGHT INTERACTIVE SHOWCASE */}
        <div className="pakns-services-visual">

          {/* FEATURED SERVICE */}
          <div className="pakns-featured-service" key={selectedService.id}>
            <div className="pakns-featured-image">
              <img
                src={selectedService.image}
                alt={selectedService.alt}
              />

              <div className="pakns-featured-image-overlay" />

              <span className="pakns-featured-index">
                {selectedService.id} / 06
              </span>

              <span className="pakns-featured-image-label">
                PAKNS TECHNOLOGY & CONSULTANCY
              </span>
            </div>

            <div className="pakns-featured-content">
              <span className="pakns-featured-category">
                <span />
                {selectedService.category}
              </span>

              <h3>{selectedService.title}</h3>

              <p>{selectedService.detail}</p>

              <ul className="pakns-featured-points">
                {selectedService.points.map((point, index) => (
                  <li key={index}>
                    <span>✓</span>
                    {point}
                  </li>
                ))}
              </ul>

              <a href="/services" className="pakns-featured-link">
                Discover this service
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* SERVICE SELECTORS */}
          <div className="pakns-service-selector-heading">
            <span>EXPLORE OUR EXPERTISE</span>
            <span>SELECT A SERVICE</span>
          </div>

          <div className="pakns-service-grid">
            {services.map((service) => {
              const isActive = activeService === service.id;

              return (
                <button
                  key={service.id}
                  type="button"
                  className={`pakns-service-option ${
                    isActive ? "is-active" : ""
                  }`}
                  onClick={() => setActiveService(service.id)}
                  aria-pressed={isActive}
                >
                  <span className="pakns-option-number">
                    {service.id}
                  </span>

                  <span className="pakns-option-title">
                    {service.shortTitle}
                  </span>

                  <span className="pakns-option-arrow">
                    ↗
                  </span>
                </button>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurServices;
