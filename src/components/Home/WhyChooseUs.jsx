

const reasons = [
  {
    number: "01",
    title: "Automobile Business Management",
    description:
      "Simplify automobile business operations with better control over records, transactions, processes and business activities.",
    icon: "car",
    className: "why-card-automobile",
  },
  {
    number: "02",
    title: "Transparency & Operational Control",
    description:
      "Improve visibility into business activities and provide owners and investors with a more organized way to manage operations.",
    icon: "chart",
    className: "why-card-transparency",
  },
  {
    number: "03",
    title: "Smart Home Security",
    description:
      "Enhance household safety with modern security features designed to help families monitor activities and manage access.",
    icon: "shield",
    className: "why-card-home-security",
  },
  {
    number: "04",
    title: "Parental Control & Family Safety",
    description:
      "Give parents greater control over access and activity management, supporting a safer and more controlled home environment.",
    icon: "users",
    className: "why-card-parental",
  },
];

const WhyIcon = ({ type }) => {
  const paths = {
    car: (
      <>
        <path d="M5 17h14l1-5-2-5H6l-2 5 1 5Z" />
        <path d="M4 12h16" />
        <circle cx="7.5" cy="17.5" r="1.5" />
        <circle cx="16.5" cy="17.5" r="1.5" />
        <path d="M7 7l1-3h8l1 3" />
      </>
    ),
    
    chart: (
      <>
        <path d="M4 19V5" />
        <path d="M4 19h17" />
        <path d="m7 15 4-4 3 2 5-6" />
        <path d="M16 7h3v3" />
      </>
    ),
    
    shield: (
      <>
        <path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </>
    ),
    
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-2a6 6 0 0 1 12 0v2" />
        <path d="M16 5.5a3 3 0 0 1 0 5.8" />
        <path d="M18 14a5 5 0 0 1 3 4v2" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[type]}
    </svg>
  );
};

const WhyChooseUs = () => {
  return (
    <section className="pakns-why" id="why-us">
      <div className="pakns-why-container">

        {/* SECTION INTRO */}
        <div className="pakns-why-left">
          <div className="pakns-why-eyebrow">
            <span className="pakns-eyebrow-dot" />
            SOLUTIONS
          </div>

          <h2>
            Business Application
            <span>and</span><strong>Home Security</strong>
          </h2>
          <br />
          <h3>1. Automobile Management System</h3>
          <p className="pakns-why-description">
          A smart solution designed to simplify automobile business operations, providing better
          management, transparency, and convenience for business owners and investors.
          </p>

          <h3>2. Home Security & Parental Control</h3>
          <p className="pakns-why-description">A modern home security solution featuring advanced parental controls, helping families
            enhance home safety, monitor activities, and manage access with greater control and
            peace of mind.</p>

          {/* <div className="pakns-why-points">
            <div className="pakns-why-point">
              <span className="why-check">✓</span>
              <span>Business-focused technology decisions</span>
            </div>

            <div className="pakns-why-point">
              <span className="why-check">✓</span>
              <span>Practical solutions, not just recommendations</span>
            </div>

            <div className="pakns-why-point">
              <span className="why-check">✓</span>
              <span>Governance, security and capability development</span>
            </div>
          </div> */}

          <a href="/contact" className="pakns-why-link">
            Let's Talk About Your Goals
            <span>↗</span>
          </a>
        </div>

        {/* RIGHT SIDE BENTO GRID */}
        <div className="pakns-why-right">

          <div className="pakns-why-card-grid">
            {reasons.map((reason) => (
              // <article
              //   className={`pakns-why-card ${reason.className}`}
              //   key={reason.number}
              // >
              //   <div className="why-card-top">
              //     <span className="why-card-number">
              //       {reason.number}
              //     </span>

              //     <div className="why-card-icon">
              //       <WhyIcon type={reason.icon} />
              //     </div>
              //   </div>

              //   <div className="why-card-content">
              //     <h3>{reason.title}</h3>
              //     <p>{reason.description}</p>
              //   </div>

              //   <span className="why-card-decoration" />
              // </article>

<article
  className={`pakns-why-card ${reason.className}`}
  key={reason.number}
>
  <div className="why-card-art">
    <WhyIcon type={reason.icon} />
  </div>

  <div className="why-card-top">
    <span className="why-card-number">
      {reason.number}
    </span>

    <div className="why-card-icon">
      <WhyIcon type={reason.icon} />
    </div>
  </div>

  <div className="why-card-content">
    <h3>{reason.title}</h3>
    <p>{reason.description}</p>
  </div>

  <span className="why-card-decoration" />
  <span className="why-card-accent" />
</article>

            ))}
          </div>

          {/* BOTTOM HIGHLIGHT */}
          <div className="pakns-why-highlight">
            <div className="why-highlight-symbol">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 12h16M13 5l7 7-7 7" />
              </svg>
            </div>

            <div>
              <span>TECHNOLOGY THAT MAKES A DIFFERENCE</span>
              <h3>Smarter Business. Safer Homes.</h3>
            </div>

            <div className="why-highlight-orbit" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;