
// import React from "react";

const CompanyOverview = () => {
  return (
    <section className="pakns-overview">

      <div className="pakns-overview-container">

        {/* Section Heading */}
        <div className="pakns-overview-heading">
          <span className="pakns-overview-eyebrow">
            <span className="eyebrow-line"></span>
            EMPOWERING BUSINESSES THROUGH TECHNOLOGY
          </span>

          <h2>
            Technology That Moves
            <span> Businesses Forward.</span>
          </h2>

          <p>
            We combine technology, strategic IT consulting and professional
            expertise to help organizations build secure, efficient and
            future-ready operations.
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

              <h3>End-to-End IT Solutions</h3>

              <p>
                From infrastructure and network security to enterprise
                systems, we deliver technology solutions built around
                your business needs.
              </p>

              <span className="overview-card-index">01 / SOLUTIONS</span>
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

              <h3>Trusted Partnerships</h3>

              <p>
                Working with leading technology brands to bring
                reliable, scalable and industry-recognized solutions
                to our clients.
              </p>

              <span className="overview-card-index">02 / TRUST</span>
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
                Equipping professionals and organizations with
                practical knowledge, technical skills and
                industry-relevant training.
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
