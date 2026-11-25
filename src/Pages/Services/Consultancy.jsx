import { Link } from "react-router-dom";
import HomeCTA from "../../components/Home/CTA";

const services = [
  {
    number: "01",
    icon: "infrastructure",
    tag: "IT INFRASTRUCTURE",
    title: "Infrastructure & Network Consultancy",
    description:
      "Build a technology environment that is secure, scalable and ready for what comes next. We help organizations plan, implement, maintain and optimize the infrastructure that keeps their operations connected.",
    points: [
      "IT infrastructure planning, implementation and maintenance",
      "Network architecture, design, implementation and security",
      "Cloud solutions and infrastructure optimization",
      "Data-centre management and virtualization",
      "Legacy-system modernization and technology upgrades",
      "High-performance networks and cyber-resilient environments",
    ],
    outcome: "A reliable, high-performing and future-ready IT environment.",
    className: "consultancy-infrastructure",
    image: "/images/network-consultancy.png",
  },
  {
    number: "02",
    icon: "shield",
    tag: "CYBERSECURITY LEADERSHIP",
    title: "vCISO Program Implementation",
    description:
      "Effective cybersecurity requires more than technology. Our Virtual Chief Information Security Officer (vCISO) services provide organizations with access to experienced security leadership, strategic direction and ongoing guidance without the commitment of a full-time executive appointment.",
    points: [
      "Cybersecurity strategy and security program development",
      "Information security governance and policy guidance",
      "Security risk identification and management",
      "Security posture reviews and improvement planning",
      "Compliance and security-framework alignment",
      "Ongoing cybersecurity leadership and advisory support",
    ],
    outcome: "Clear security direction, stronger oversight and informed decisions.",
    className: "consultancy-vciso",
    image: "/images/ciso.jpg",
  },
  {
    number: "03",
    icon: "continuity",
    tag: "BUSINESS RESILIENCE",
    title: "BCMS Implementation & Audit",
    description:
      "Unexpected disruptions can affect operations, customer confidence and business performance. We support organizations in establishing and evaluating Business Continuity Management Systems (BCMS) in line with ISO 22301, helping them prepare for disruption and strengthen organizational resilience.",
    points: [
      "BCMS planning and implementation support",
      "Business impact analysis (BIA) guidance",
      "Business continuity risk assessment",
      "Business continuity strategies and recovery planning",
      "Documentation, procedures and awareness support",
      "BCMS audits and continual improvement recommendations",
    ],
    outcome: "Better preparedness, structured recovery and greater business resilience.",
    className: "consultancy-bcms",
    image: "/images/bcms.webp",
  },
  {
    number: "04",
    icon: "governance",
    tag: "GOVERNANCE, RISK & COMPLIANCE",
    title: "GRC & ISMS Advisory",
    description:
      "Strong governance, effective risk management and regulatory compliance work together. Our GRC advisory approach helps organizations understand their obligations, manage information-security risks and establish structured management practices aligned with applicable industry standards and regulations.",
    points: [
      "Governance framework development and advisory",
      "Enterprise and information-security risk management",
      "Compliance assessment and improvement guidance",
      "Information Security Management System (ISMS) advisory",
      "Security policies, procedures and control guidance",
      "Alignment with relevant standards and regulatory requirements",
    ],
    outcome: "Stronger accountability, better risk visibility and structured compliance.",
    className: "consultancy-grc",
    image: "/images/grc.jpg",
  },
];

const engagementSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your organization, business priorities, existing technology environment and the challenges you need to address.",
  },
  {
    number: "02",
    title: "Assess",
    description:
      "We evaluate your current position, identify gaps and risks, and establish practical priorities based on your objectives.",
  },
  {
    number: "03",
    title: "Strategize",
    description:
      "We develop a clear roadmap with recommendations, implementation priorities and a direction aligned with your business.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We support implementation, review progress and help refine your approach as your organization and technology needs evolve.",
  },
];

const outcomes = [
  {
    number: "01",
    title: "Clarity in Decision-Making",
    description:
      "Make technology and security decisions with a clearer understanding of priorities, risks and business impact.",
    image: "/images/clarity.webp"
    },
  {
    number: "02",
    title: "Reduced Technology Risk",
    description:
      "Identify weaknesses, strengthen controls and take a more structured approach to protecting business operations.",
      image: "/images/risk.jpg"
    },
  {
    number: "03",
    title: "Operational Resilience",
    description:
      "Prepare for disruption with better planning, continuity practices and recovery strategies.",
      image: "/images/resilience.jpg"
    },
  {
    number: "04",
    title: "Technology That Scales",
    description:
      "Build an environment that can adapt to changing requirements, new opportunities and future growth.",
      image: "/images/scaling.jpg"
    },
];

function ServiceIcon({ type, className = "" }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const paths = {
    infrastructure: (
      <>
        <rect x="4" y="4" width="16" height="6" rx="1.5" />
        <rect x="4" y="14" width="16" height="6" rx="1.5" />
        <path d="M8 7h.01M8 17h.01M12 7h4M12 17h4M12 10v4" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z" />
        <path d="m8.5 12 2.2 2.2 4.8-4.8" />
      </>
    ),
    continuity: (
      <>
        <path d="M20 7v5h-5M4 17v-5h5" />
        <path d="M5.6 9a7 7 0 0 1 11.8-2L20 12M4 12l2.6 5a7 7 0 0 0 11.8-2" />
        <path d="M12 8v4l2.5 1.5" />
      </>
    ),
    governance: (
      <>
        <path d="M12 3 3.5 7v1.5c0 5.2 3.5 9.5 8.5 12.5 5-3 8.5-7.3 8.5-12.5V7L12 3Z" />
        <path d="M8 10h8M8 13h8M8 16h4" />
      </>
    ),
  };

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="28"
      height="28"
      aria-hidden="true"
      {...common}
    >
      {paths[type]}
    </svg>
  );
}

function Consultancy() {
  return (
    <div className="consultancy-page">
      
{/* HERO */}
<section className="consultancy-hero">
  <div className="consultancy-hero-background" />
  <div className="consultancy-hero-overlay" />
  <div className="consultancy-hero-grid" />

  <div className="consultancy-container consultancy-hero-layout">
    <div className="consultancy-hero-content">
      <div className="consultancy-eyebrow consultancy-eyebrow-light">
        <span />
        CONSULTANCY & ADVISORY SERVICES
      </div>

      <h1>
        Better Technology Decisions.
        <span> Stronger Business Foundations.</span>
      </h1>

      <p>
        Navigate technology, cybersecurity, governance and business
        continuity with expert guidance. We help you turn complex
        challenges into clear strategies and practical business outcomes.
      </p>

      <div className="consultancy-hero-actions">
        <a href="#consultancy-services" className="consultancy-button-primary">
          Explore Our Expertise
          <span>↗</span>
        </a>

        <Link to="/contact" className="consultancy-button-outline">
          Talk to an Advisor
        </Link>
      </div>

      <div className="consultancy-hero-proof">
        <div>
          <span className="proof-dot" />
          STRATEGIC IT ADVISORY
        </div>
        <div>
          <span className="proof-dot" />
          GOVERNANCE & SECURITY
        </div>
        <div>
          <span className="proof-dot" />
          BUSINESS RESILIENCE
        </div>
      </div>
    </div>
  </div>

  <div className="consultancy-hero-bottom">
    <div className="consultancy-container">
      <span>01 / EXPERTISE</span>
      <span>ADVISORY THAT MOVES BUSINESS FORWARD</span>
    </div>
  </div>
</section>


    
{/* CONSULTANCY INTRO */}
<section className="consultancy-intro">
  <div className="consultancy-container">

    <div className="consultancy-intro-layout">

      {/* LEFT: EDITORIAL HEADING */}
      <div className="consultancy-intro-heading">

        <div className="consultancy-eyebrow">
          <span />
          WE KNOW HOW TO MAKE TECHNOLOGY WORK
        </div>

        <div className="consultancy-intro-heading-main">
          <span className="consultancy-intro-index">01 / OUR APPROACH</span>

          <h2>
            Your Technology
            <span>Challenges.</span>
            <strong>Our Strategic</strong>
            <strong>Perspective.</strong>
          </h2>

          <div className="consultancy-intro-heading-line">
            <span />
            <span />
          </div>
        </div>

      </div>

      {/* RIGHT: INTRODUCTION */}
      <div className="consultancy-intro-copy">

        <div className="consultancy-intro-lead-wrap">
          <span className="consultancy-intro-quote">“</span>

          <p className="consultancy-intro-lead">
            Managing technology should move your business forward,
            not take your attention away from running it.
          </p>
        </div>

        <p>
          At Pakistan Network Solutions (PAKNS), we bring together
          expertise across IT, information security, professional training
          and Governance, Risk & Compliance (GRC). We help organizations
          make informed decisions, strengthen their technology
          environments and respond confidently to an evolving digital
          landscape.
        </p>

        <p>
          From infrastructure and cybersecurity to risk management and
          business continuity, our approach connects technical expertise
          with practical business priorities. We adapt to emerging trends
          and threats, helping turn complex requirements into opportunities
          for improvement and growth.
        </p>

        <div className="consultancy-intro-signature">
          <span className="consultancy-intro-signature-line" />
          <span>STRATEGY WITH PURPOSE. TECHNOLOGY WITH DIRECTION.</span>
        </div>

      </div>

    </div>

  </div>
</section>

      {/* FOUR SERVICE AREAS */}
      <section
        className="consultancy-services"
        id="consultancy-services"
      >
        <div className="consultancy-container">
          <div className="consultancy-section-heading">
            <div>
              <div className="consultancy-eyebrow">
                <span />
                OUR CONSULTANCY EXPERTISE
              </div>
              <h2>
                The Right Expertise.
                <span> Where It Matters Most.</span>
              </h2>
            </div>
            <p>
              Our advisory services address the technology, security and
              operational foundations that help organizations work with
              confidence and prepare for the future.
            </p>
          </div>

          <div className="consultancy-service-list">
            {services.map((service) => (
              <article
                className={`consultancy-service-card ${service.className}`}
                key={service.number}
              >

                <div
                  className="consultancy-service-visual"
                  style={{
                    backgroundImage: `url(${service.image})`,
                  }}
                >
                  {/* <div className="service-visual-overlay" /> */}

                  <span className="service-card-number">{service.number}</span>

                  {/* <div className="service-card-icon">
                    <ServiceIcon type={service.icon} />
                  </div> */}

                  <span className="service-card-watermark">
                    {service.number}
                  </span>

                  <span className="service-card-vertical">
                    PAKNS / ADVISORY
                  </span>
                </div>

                <div className="consultancy-service-content">
                  <span className="consultancy-service-tag">
                    {service.tag}
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="consultancy-service-points">
                    <h4>WHAT WE HELP YOU ADDRESS</h4>
                    <ul>
                      {service.points.map((point) => (
                        <li key={point}>
                          <span>↗</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="consultancy-service-outcome">
                    <span>THE OUTCOME</span>
                    <strong>{service.outcome}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      
<section className="consultancy-approach">
  <div className="consultancy-container">

    <div className="consultancy-approach-heading">
      <div>
        <div className="consultancy-eyebrow">
          <span />
          A CLEARER WAY FORWARD
        </div>

        <h2>
          From Complex Challenges
          <span> To Practical Direction.</span>
        </h2>
      </div>

      <p>
        Every organization has different priorities. Our approach starts
        by understanding yours, then builds a practical path from
        assessment to improvement.
      </p>
    </div>

    <div className="consultancy-steps">
      <div className="consultancy-steps-track">
        <span />
      </div>

      {engagementSteps.map((step, index) => (
        <article
          className="consultancy-step"
          key={step.number}
        >
          <div className="consultancy-step-marker">
            <span>{step.number}</span>
          </div>

          <div className="consultancy-step-card">
            <div className="consultancy-step-card-top">
              <span>STAGE {step.number}</span>
              <div className="consultancy-step-icon">
                {index === 0 && (
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="10.5" cy="10.5" r="6.5" />
                    <path d="m15.5 15.5 5 5M8 10.5h5M10.5 8v5" />
                  </svg>
                )}
                {index === 1 && (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3Z" />
                    <path d="m8.5 12 2.3 2.3 4.7-5" />
                  </svg>
                )}
                {index === 2 && (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 19h16M6 16l4-5 3 2 5-7" />
                    <path d="M14 6h4v4" />
                    <circle cx="6" cy="16" r="1" />
                  </svg>
                )}
                {index === 3 && (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 12.5 9 17l11-11" />
                    <circle cx="12" cy="12" r="9" />
                  </svg>
                )}
              </div>
            </div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>

            <div className="consultancy-step-card-bottom">
              <span>PAKNS / ADVISORY</span>
              <span className="consultancy-step-arrow">↗</span>
            </div>
          </div>
        </article>
      ))}
    </div>

    <div className="consultancy-approach-footer">
      <div className="consultancy-approach-footer-label">
        <span>OUR COMMITMENT</span>
        <strong>One connected approach.</strong>
      </div>

      <div className="consultancy-approach-footer-process">
        <span>Understand</span>
        <i>→</i>
        <span>Assess</span>
        <i>→</i>
        <span>Strategize</span>
        <i>→</i>
        <span>Improve</span>
      </div>

      <div className="consultancy-approach-footer-mark">
        PAKNS
      </div>
    </div>

  </div>
</section>


      
<section className="consultancy-outcomes">
  <div className="consultancy-outcomes-decoration" />

  <div className="consultancy-container">
    <div className="consultancy-outcomes-layout">

      <div className="consultancy-outcomes-intro">
        <div className="consultancy-eyebrow">
          <span />
          THE VALUE OF THE RIGHT ADVICE
        </div>

        <h2>
          More Than Recommendations.
          <span>Meaningful Business Progress.</span>
        </h2>

        <p>
          Good consultancy connects expertise with action. Our goal is to
          help your organization build stronger foundations, make better
          decisions and move forward with greater confidence.
        </p>

        <Link to="/contact" className="consultancy-text-link">
          Discuss Your Requirements <span>↗</span>
        </Link>

        <div className="consultancy-outcomes-note">
          <span className="consultancy-outcomes-note-line" />
          <span>STRATEGY THAT LEADS TO ACTION</span>
        </div>
      </div>

      <div className="consultancy-outcome-grid">
        {outcomes.map((item) => (
          <article
            className="consultancy-outcome-card"
            key={item.number}
            style={{ "--outcome-image": `url("${item.image}")` }}
          >
            <div className="consultancy-outcome-image" />

            <div className="consultancy-outcome-card-top">
              <span>{item.number}</span>
              <i>↗</i>
            </div>

            <div className="consultancy-outcome-card-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>

    </div>
  </div>
</section>


      {/* WHY PAKNS */}
      {/* <section className="consultancy-why">
        <div className="consultancy-container consultancy-why-layout">
          <div className="consultancy-why-heading">
            <div className="consultancy-eyebrow consultancy-eyebrow-light">
              <span />
              WHY PAKNS
            </div>
            <h2>
              Expertise You Can Rely On.
              <span> Commitment You Can Trust.</span>
            </h2>
            <p>
              Choosing PAKNS means working with a team focused on delivering
              dependable expertise, practical solutions and measurable
              progress. We value your time, your objectives and the confidence
              you place in our work.
            </p>
            <Link to="/contact" className="consultancy-button-primary">
              Work With Our Team <span>↗</span>
            </Link>
          </div>

          <div className="consultancy-why-points">
            <div>
              <span>01</span>
              <section>
                <h3>Experienced Professionals</h3>
                <p>
                  Subject-matter expertise across technology, information
                  security, professional training and GRC.
                </p>
              </section>
            </div>
            <div>
              <span>02</span>
              <section>
                <h3>Quality-Focused Delivery</h3>
                <p>
                  A commitment to dependable work that meets your requirements
                  and expectations.
                </p>
              </section>
            </div>
            <div>
              <span>03</span>
              <section>
                <h3>Cost-Effective Solutions</h3>
                <p>
                  Practical recommendations that consider your business needs
                  and available resources.
                </p>
              </section>
            </div>
            <div>
              <span>04</span>
              <section>
                <h3>Timely Execution</h3>
                <p>
                  Respect for your priorities, timelines and the importance of
                  keeping business moving.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section> */}

      {/* FINAL CTA */}
      <HomeCTA
        eyebrow="LET'S MOVE FORWARD"
        title="Make Your Next Technology Decision a Better One."
        description="Whether you are strengthening your IT infrastructure, improving cybersecurity governance or preparing your business for disruption, let's discuss how PAKNS can help."
        primaryText="Talk to an Advisor"
        primaryHref="/contact"
        secondaryText="Explore Our Solutions"
        secondaryHref="/services"
      />
    </div>
  );
}

export default Consultancy;
