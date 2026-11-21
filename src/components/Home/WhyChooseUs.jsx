

const reasons = [
  {
    number: "01",
    title: "Governance-First Thinking",
    description:
      "We bring governance, risk and compliance into technology decisions, helping organizations build a stronger foundation.",
    icon: "shield",
    className: "why-card-governance",
  },
  {
    number: "02",
    title: "Strategy Meets Implementation",
    description:
      "We go beyond recommendations, helping turn technology plans into practical solutions and working systems.",
    icon: "layers",
    className: "why-card-implementation",
  },
  {
    number: "03",
    title: "Security & Resilience",
    description:
      "We help organizations strengthen their security posture and prepare their operations for disruption.",
    icon: "lock",
    className: "why-card-security",
  },
  {
    number: "04",
    title: "Knowledge That Empowers",
    description:
      "Through professional and corporate training, we help teams develop the skills to manage technology with confidence.",
    icon: "users",
    className: "why-card-training",
  },
];

const WhyIcon = ({ type }) => {
  const paths = {
    shield: (
      <>
        <path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 16 9 5 9-5" />
      </>
    ),
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        <path d="M12 14v3" />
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
            WHY PAKNS
          </div>

          <h2>
            Technology Is Only
            <span>Part of the Answer.</span>
            <strong>We Make It Work for You.</strong>
          </h2>

          <p className="pakns-why-description">
            Successful technology is about more than systems and
            infrastructure. It takes the right strategy, strong
            governance, security and people who know how to make
            everything work together.
          </p>

          <div className="pakns-why-points">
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
          </div>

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
              <span>ONE CONNECTED APPROACH</span>
              <h3>Advisory. Implementation. Empowerment.</h3>
            </div>

            <div className="why-highlight-orbit" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;