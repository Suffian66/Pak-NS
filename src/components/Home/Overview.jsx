
// import React from "react";

const CompanyOverview = () => {
  return (
    <section className="pakns-overview">

      <div className="pakns-overview-container">

        {/* Section Heading */}
        <div className="pakns-overview-heading">
          <span className="pakns-overview-eyebrow">
            <span className="eyebrow-line"></span>
            PAKNS - YOUR TRUSTED PARTNER
          </span>

          <h2>
          Bridging Business Objectives
            <span> Technology, and People</span>
          </h2>

          <p>
          Achieving business objectives requires the right strategy, skilled people,
          effective processes, and appropriate technology. At Pakistan Network Solutions (PakNS), we
          help organizations navigate these challenges through tailored consultancy and advisory services,
          enabling them to strengthen governance, manage risks, enhance cybersecurity, and build
          operational resilience.
          <br /> <br />
          We also empower professionals and organizations through industry-relevant training,
          awareness, and internationally recognized certification programs, helping individuals develop
          the knowledge and skills needed to succeed in an evolving business and technology landscape.
          </p>
        </div>

        {/* Main Visual Composition */}
        <div className="pakns-overview-body">

          {/* Left Image */}
          <div className="pakns-overview-image">
            <img
              src="/images/overview-3.jpg"
              alt="Business professionals collaborating in a modern corporate environment"
            />

            <div className="overview-image-overlay"></div>

            <div className="overview-image-caption">
              <span className="caption-dot"></span>
              TECHNOLOGY. TRUST. TRANSFORMATION.
            </div>

            <div className="overview-image-number">01</div>
          </div>

          {/* Overlapping Cards */}
          <div className="pakns-overview-cards">

            {/* Card 1 */}
            <div className="overview-card overview-card-light card-solutions">
              <div className="overview-card-icon">
                <svg viewBox="0 0 48 48" fill="none">
                  <rect x="7" y="9" width="34" height="25" rx="3" />
                  <path d="M17 40h14M24 34v6M15 17h18M15 23h12" />
                  <path d="m29 28 4 4 7-8" />
                </svg>
              </div>

              <h3>Advisory & Managed Services</h3>

              <p>
              We help organizations strengthen cybersecurity, governance, and
              operational resilience through expert advisory and managed services covering IT/OT
              security, GRC, Business Continuity, and Risk Management.
              </p>

              <span className="overview-card-index">01 / SERVICES</span>
            </div>

            {/* Card 2 */}
            <div className="overview-card overview-card-blue card-partnerships">
              <div className="overview-card-icon">
                <svg viewBox="0 0 48 48" fill="none">
                  <path d="M8 18 24 8l16 10-16 10L8 18Z" />
                  <path d="M8 18v13l16 10 16-10V18" />
                  <path d="M24 28v13M16 13l16 10M16 23l16-10" />
                </svg>
              </div>

              <h3>Digital Transformation</h3>

              <p>
              Simplify business operations with our user-friendly digital solutions,
              including Automobile Management System (AMS) and Inventory Management System
              (IMS), designed to improve efficiency and productivity.
              </p>

              <span className="overview-card-index">02 / SOLUTIONS</span>
            </div>

            {/* Card 3 */}
            <div className="overview-card overview-card-light card-training">
              <div className="overview-card-icon">
                <svg viewBox="0 0 48 48" fill="none">
                  <path d="m5 17 19-9 19 9-19 9L5 17Z" />
                  <path d="M13 22v11c7 6 15 6 22 0V22" />
                  <path d="M43 18v14" />
                  <circle cx="43" cy="35" r="2" />
                </svg>
              </div>

              <h3>Professional Development</h3>

              <p>
              Industry-recognized professional training, certification programs, and
              customized awareness sessions to strengthen individual competencies and organizational
              capabilities.
              </p>

              <span className="overview-card-index">03 / LEARNING</span>
            </div>

          </div>
        </div>

        {/* Bottom Trust Strip */}
        {/* <div className="pakns-overview-footer">
          <div className="overview-footer-item">
            <span className="footer-check">✓</span>
            Strategic IT Advisory
          </div>

          <div className="overview-footer-item">
            <span className="footer-check">✓</span>
            Enterprise Technology
          </div>

          <div className="overview-footer-item">
            <span className="footer-check">✓</span>
            Governance & Security
          </div>

          <div className="overview-footer-item">
            <span className="footer-check">✓</span>
            Corporate Training
          </div>
        </div> */}

      </div>
    </section>
  );
};

export default CompanyOverview;
