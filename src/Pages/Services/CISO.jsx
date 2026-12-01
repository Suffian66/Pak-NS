
import { Link } from "react-router-dom";
import HomeCTA from "../../components/Home/CTA";

const services = [
  {
    number: "01",
    tag: "VIRTUAL SECURITY LEADERSHIP",
    title: "Virtual CISO Leadership & Governance",
    description:
      "Get access to strategic information security leadership without the cost and commitment of a full-time executive appointment. Our vCISO service helps establish direction, strengthen accountability and connect security priorities with your organization's business objectives.",
    points: [
      "Virtual CISO leadership and ongoing security advisory",
      "Information security strategy and governance",
      "Security roles, responsibilities and accountability",
      "Executive-level security reporting and guidance",
      "Security committee and management review support",
      "Alignment of security priorities with business objectives",
    ],
    outcome:
      "Consistent security leadership, clearer accountability and informed decision-making.",
    className: "consultancy-vciso-leadership",
    image: "/images/vciso-leadership.jpg",
  },
  {
    number: "02",
    tag: "SECURITY STRATEGY & DEVELOPMENT",
    title: "Security Strategy & Program Development",
    description:
      "A successful security program needs a clear direction, defined priorities and a practical roadmap. We help organizations assess their current security position and develop a structured program that supports their operational needs and long-term objectives.",
    points: [
      "Current security posture and maturity reviews",
      "Information security strategy development",
      "Security program roadmaps and improvement plans",
      "Information security policies and procedures",
      "Security framework alignment and control planning",
      "Security awareness and organizational engagement",
    ],
    outcome:
      "A structured security program with defined priorities and a practical improvement roadmap.",
    className: "consultancy-security-strategy",
    image: "/images/security-strategy.jpg",
  },
  {
    number: "03",
    tag: "RISK, COMPLIANCE & ASSURANCE",
    title: "Security Risk & Compliance Management",
    description:
      "Understand your information security risks and take a structured approach to managing them. We support organizations in developing risk management practices, evaluating control environments and aligning security programs with relevant standards and regulatory requirements.",
    points: [
      "Information security risk assessments",
      "Risk treatment planning and follow-up",
      "ISO 27001 and ISMS advisory support",
      "Security control reviews and gap assessments",
      "Compliance readiness and improvement guidance",
      "Risk registers, reporting and management oversight",
    ],
    outcome:
      "Improved risk visibility, stronger control oversight and a more organized approach to compliance.",
    className: "consultancy-security-risk",
    image: "/images/security-risk.jpg",
  },
  {
    number: "04",
    tag: "SECURITY OPERATIONS & OVERSIGHT",
    title: "Security Program Oversight & Improvement",
    description:
      "Security is not a one-time project. It requires regular oversight, performance monitoring and continuous improvement. We help organizations review their security initiatives, track progress and maintain focus on the risks and priorities that matter most.",
    points: [
      "Security program performance and progress reviews",
      "Security initiative and action-plan oversight",
      "Incident response governance and coordination guidance",
      "Third-party and supplier security oversight",
      "Security metrics, dashboards and management reporting",
      "Continual improvement recommendations",
    ],
    outcome:
      "Better visibility of security performance and a program that continues to evolve.",
    className: "consultancy-security-oversight",
    image: "/images/security-oversight.jpg",
  },
];

const engagementSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your organization, business objectives, existing security arrangements, technology environment and expectations from a vCISO engagement.",
  },
  {
    number: "02",
    title: "Assess",
    description:
      "We review your security posture, governance practices, risk exposure and existing controls to identify gaps and establish improvement priorities.",
  },
  {
    number: "03",
    title: "Strategize",
    description:
      "We develop a security roadmap, define program priorities and establish the policies, governance practices and initiatives needed to move forward.",
  },
  {
    number: "04",
    title: "Lead & Improve",
    description:
      "We provide ongoing advisory and program oversight, review progress, support management decisions and help refine your security program as needs evolve.",
  },
];

const outcomes = [
  {
    number: "01",
    title: "Access to Security Leadership",
    description:
      "Gain strategic security guidance and executive-level oversight without appointing a full-time CISO.",
    image: "/images/vciso-outcome-leadership.jpg",
  },
  {
    number: "02",
    title: "Clear Security Direction",
    description:
      "Establish priorities, responsibilities and a practical roadmap for strengthening your security program.",
    image: "/images/vciso-outcome-strategy.jpg",
  },
  {
    number: "03",
    title: "Stronger Risk Governance",
    description:
      "Improve risk visibility, management oversight and alignment with relevant security requirements.",
    image: "/images/vciso-outcome-governance.jpg",
  },
  {
    number: "04",
    title: "Continuous Improvement",
    description:
      "Maintain momentum through regular reviews, progress monitoring and ongoing security program development.",
    image: "/images/vciso-outcome-improvement.jpg",
  },
];

function VCISO() {
  return (
    <div className="consultancy-page vciso-page">

      {/* HERO */}
      <section className="consultancy-hero">
        <div className="consultancy-hero-background" />
        <div className="consultancy-hero-overlay" />
        <div className="consultancy-hero-grid" />

        <div className="consultancy-container consultancy-hero-layout">
          <div className="consultancy-hero-content">
            <div className="consultancy-eyebrow consultancy-eyebrow-light">
              <span />
              vCISO & SECURITY PROGRAMS
            </div>

            <h1>
              Strategic Security Leadership.
              <span> A Stronger Security Program.</span>
            </h1>

            <p>
              Build a more structured approach to information security
              with experienced leadership, practical strategy and
              ongoing program oversight. PAKNS helps organizations
              strengthen security governance, manage risks and align
              cybersecurity priorities with business objectives.
            </p>

            <div className="consultancy-hero-actions">
              <a
                href="#consultancy-services"
                className="consultancy-button-primary"
              >
                Explore Our Programs
                <span>↗</span>
              </a>

              <Link to="/contact" className="consultancy-button-outline">
                Discuss Your Requirements
              </Link>
            </div>

            <div className="consultancy-hero-proof">
              <div>
                <span className="proof-dot" />
                VIRTUAL CISO LEADERSHIP
              </div>
              <div>
                <span className="proof-dot" />
                SECURITY GOVERNANCE
              </div>
              <div>
                <span className="proof-dot" />
                RISK & COMPLIANCE
              </div>
            </div>
          </div>
        </div>

        <div className="consultancy-hero-bottom">
          <div className="consultancy-container">
            <span>01 / SECURITY LEADERSHIP</span>
            <span>STRATEGY. GOVERNANCE. CONTINUOUS IMPROVEMENT.</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="consultancy-intro">
        <div className="consultancy-container">
          <div className="consultancy-intro-layout">

            <div className="consultancy-intro-heading">
              <div className="consultancy-eyebrow">
                <span />
                SECURITY LEADERSHIP THAT MOVES BUSINESS FORWARD
              </div>

              <div className="consultancy-intro-heading-main">
                <span className="consultancy-intro-index">
                  01 / OUR APPROACH
                </span>

                <h2>
                  Security Needs
                  <span>More Than</span>
                  <strong>Technology.</strong>
                  <strong>It Needs Direction.</strong>
                </h2>

                <div className="consultancy-intro-heading-line">
                  <span />
                  <span />
                </div>
              </div>
            </div>

            <div className="consultancy-intro-copy">
              <div className="consultancy-intro-lead-wrap">
                <span className="consultancy-intro-quote">“</span>

                <p className="consultancy-intro-lead">
                  Effective cybersecurity starts with leadership,
                  clear priorities and a program that evolves
                  with your business.
                </p>
              </div>

              <p>
                Organizations need more than security tools and
                technical controls to manage today's information
                security challenges. They need a clear strategy,
                effective governance and informed leadership to
                ensure security remains connected to business
                priorities.
              </p>

              <p>
                Through our Virtual Chief Information Security
                Officer (vCISO) services, PAKNS provides strategic
                security guidance and ongoing advisory support.
                We help organizations establish security programs,
                understand risks, improve governance and develop
                a practical roadmap for continuous improvement.
              </p>

              <div className="consultancy-intro-signature">
                <span className="consultancy-intro-signature-line" />
                <span>
                  LEADERSHIP WITH PURPOSE. SECURITY WITH DIRECTION.
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOUR SECURITY PROGRAM AREAS */}
      <section
        className="consultancy-services"
        id="consultancy-services"
      >
        <div className="consultancy-container">
          <div className="consultancy-section-heading">
            <div>
              <div className="consultancy-eyebrow">
                <span />
                OUR vCISO & SECURITY EXPERTISE
              </div>

              <h2>
                Security Leadership.
                <span> Across Every Priority.</span>
              </h2>
            </div>

            <p>
              Our vCISO and security program services bring together
              leadership, strategy, risk management and ongoing
              oversight to help organizations develop a more
              structured and effective security environment.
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
                  <span className="service-card-number">
                    {service.number}
                  </span>

                  <span className="service-card-watermark">
                    {service.number}
                  </span>

                  <span className="service-card-vertical">
                    PAKNS / SECURITY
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

      {/* ENGAGEMENT APPROACH */}
      <section className="consultancy-approach">
        <div className="consultancy-container">

          <div className="consultancy-approach-heading">
            <div>
              <div className="consultancy-eyebrow">
                <span />
                A STRUCTURED SECURITY JOURNEY
              </div>

              <h2>
                From Security Challenges
                <span> To Strategic Leadership.</span>
              </h2>
            </div>

            <p>
              Every organization has a different security maturity
              level and different priorities. Our engagement approach
              establishes a clear starting point and builds a practical
              path towards stronger security governance.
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
                    <span>PAKNS / SECURITY ADVISORY</span>
                    <span className="consultancy-step-arrow">↗</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="consultancy-approach-footer">
            <div className="consultancy-approach-footer-label">
              <span>OUR COMMITMENT</span>
              <strong>Leadership that stays involved.</strong>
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

      {/* BUSINESS OUTCOMES */}
      <section className="consultancy-outcomes">
        <div className="consultancy-outcomes-decoration" />

        <div className="consultancy-container">
          <div className="consultancy-outcomes-layout">

            <div className="consultancy-outcomes-intro">
              <div className="consultancy-eyebrow">
                <span />
                THE VALUE OF SECURITY LEADERSHIP
              </div>

              <h2>
                Beyond Security Controls.
                <span> Stronger Business Confidence.</span>
              </h2>

              <p>
                A well-directed security program helps organizations
                make better decisions, manage risks and maintain
                a clear view of their security priorities. Our goal
                is to bring leadership, structure and continuity
                to your security journey.
              </p>

              <Link to="/contact" className="consultancy-text-link">
                Discuss Your Requirements <span>↗</span>
              </Link>

              <div className="consultancy-outcomes-note">
                <span className="consultancy-outcomes-note-line" />
                <span>SECURITY LEADERSHIP THAT CREATES VALUE</span>
              </div>
            </div>

            <div className="consultancy-outcome-grid">
              {outcomes.map((item) => (
                <article
                  className="consultancy-outcome-card"
                  key={item.number}
                  style={{
                    "--outcome-image": `url("${item.image}")`,
                  }}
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

      {/* FINAL CTA */}
      <HomeCTA
        eyebrow="STRENGTHEN YOUR SECURITY LEADERSHIP"
        title="Is Your Security Program Ready for What Comes Next?"
        description="Whether you need virtual CISO leadership, a structured security roadmap or ongoing governance and risk oversight, PAKNS can help you take a more strategic approach to information security."
        primaryText="Discuss Your Requirements"
        primaryHref="/contact"
        secondaryText="Explore Our Security Programs"
        secondaryHref="#consultancy-services"
      />

    </div>
  );
}

export default VCISO;
