
import React from "react";
import { Link } from "react-router-dom";
import HomeCTA from "../../components/Home/CTA";

const capabilities = [
  {
    number: "01",
    title: "Virtual CISO Leadership",
    description:
      "Bring experienced information security leadership into your organization without the need for a full-time CISO appointment.",
    responsibilities: [
      "Security leadership and direction",
      "Governance structure and accountability",
      "Executive-level security reporting",
      "Security priorities and decision support",
    ],
  },
  {
    number: "02",
    title: "Security Strategy & Programs",
    description:
      "Build a structured security program that connects business objectives, security priorities, policies, and practical implementation plans.",
    responsibilities: [
      "Security posture and maturity reviews",
      "Security strategy and roadmap development",
      "Policies, standards and procedures",
      "Security awareness and alignment",
    ],
  },
  {
    number: "03",
    title: "Risk & Compliance Management",
    description:
      "Understand your organization's security risks, identify control gaps, and establish a practical approach to managing compliance obligations.",
    responsibilities: [
      "Information security risk assessments",
      "Risk treatment and mitigation planning",
      "ISO 27001 and ISMS advisory",
      "Control reviews and compliance readiness",
    ],
  },
  {
    number: "04",
    title: "Security Program Oversight",
    description:
      "Maintain visibility over security initiatives, track progress, and continuously improve your organization's security governance.",
    responsibilities: [
      "Security initiative and action-plan reviews",
      "Program progress and performance reporting",
      "Incident response governance guidance",
      "Third-party risk oversight and improvement",
    ],
  },
];

const engagementStages = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understand the business",
    description:
      "We learn about your organization, operating environment, business priorities, and existing security arrangements.",
  },
  {
    number: "02",
    title: "Assess",
    subtitle: "Establish the current position",
    description:
      "We review security governance, risk exposure, existing controls, and areas that need management attention.",
  },
  {
    number: "03",
    title: "Strategize",
    subtitle: "Define the direction",
    description:
      "We develop a prioritized security strategy, practical roadmap, and governance approach aligned with business needs.",
  },
  {
    number: "04",
    title: "Govern",
    subtitle: "Guide continuous progress",
    description:
      "We support ongoing oversight, review progress, report priorities, and help keep the security program moving forward.",
  },
];

const outcomes = [
  {
    number: "01",
    title: "Security Leadership",
    description:
      "Clear ownership, informed decisions, and executive-level direction for information security.",
  },
  {
    number: "02",
    title: "Strategic Direction",
    description:
      "A structured roadmap that connects security priorities with organizational objectives.",
  },
  {
    number: "03",
    title: "Risk Visibility",
    description:
      "Better understanding of security risks, control gaps, and areas requiring attention.",
  },
  {
    number: "04",
    title: "Continuous Improvement",
    description:
      "Ongoing governance and oversight to support a more mature security program.",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.75 12h14.5M13 5.75 19.25 12 13 18.25"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.8 19.2 5.6v5.8c0 4.7-3 8.1-7.2 9.8-4.2-1.7-7.2-5.1-7.2-9.8V5.6L12 2.8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m8.8 12 2.1 2.1 4.4-4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionEyebrow({ children, light = false }) {
  return (
    <div className={`vciso-eyebrow${light ? " vciso-eyebrow-light" : ""}`}>
      <span />
      {children}
    </div>
  );
}

export default function VCISOSecurityPrograms() {
  return (
    <main className="vciso-page">

      {/* SECTION 1 — HERO */}
      <section className="vciso-hero">
        <div className="vciso-hero-overlay" />
        <div className="vciso-hero-grid" />

        <div className="vciso-container vciso-hero-inner">
          <div className="vciso-hero-content">
            <SectionEyebrow light>
              VIRTUAL CISO & SECURITY PROGRAMS
            </SectionEyebrow>

            <h1>
              Lead Security.
              <br />
              <span>Build Confidence.</span>
              <br />
              Govern with Purpose.
            </h1>

            <p>
              Strategic cybersecurity leadership and structured security
              programs that help organizations understand risk, establish
              direction, and strengthen security governance.
            </p>

            <div className="vciso-hero-actions">
              <Link to="/contact" className="vciso-btn vciso-btn-primary">
                Discuss Your Security Needs <ArrowIcon />
              </Link>

              <a href="#vciso-capabilities" className="vciso-text-link">
                Explore Our Capabilities <span>↓</span>
              </a>
            </div>

            <div className="vciso-hero-trust">
              <span>EXECUTIVE-LEVEL GUIDANCE</span>
              <i />
              <span>RISK-LED STRATEGY</span>
              <i />
              <span>CONTINUOUS OVERSIGHT</span>
            </div>
          </div>

          <div className="vciso-hero-side">
            <div className="vciso-hero-side-line" />
            <span>CYBERSECURITY LEADERSHIP</span>
            <strong>Strategy. Risk. Governance.</strong>
          </div>
        </div>

        <div className="vciso-hero-bottom">
          <div className="vciso-container vciso-hero-bottom-inner">
            <div>
              <span>01</span>
              <strong>LEADERSHIP</strong>
            </div>
            <div>
              <span>02</span>
              <strong>STRATEGY</strong>
            </div>
            <div>
              <span>03</span>
              <strong>RISK & COMPLIANCE</strong>
            </div>
            <div>
              <span>04</span>
              <strong>PROGRAM GOVERNANCE</strong>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — INTRODUCTION */}
      <section className="vciso-intro">
        <div className="vciso-intro-bg" />
        <div className="vciso-intro-shape vciso-intro-shape-one" />
        <div className="vciso-intro-shape vciso-intro-shape-two" />

        <div className="vciso-container vciso-intro-layout">
          <div className="vciso-intro-heading">
            <SectionEyebrow>SECURITY LEADERSHIP</SectionEyebrow>

            <h2>
              Cybersecurity Needs an
              <em> Executive Strategy.</em>
            </h2>

            <div className="vciso-intro-index">
              VIRTUAL CISO / 01
            </div>
          </div>

          <div className="vciso-intro-copy">
            <div className="vciso-quote-mark">“</div>

            <h3>
              Security is not simply a technology function. It is a business
              responsibility.
            </h3>

            <p>
              Organizations need more than isolated security tools and
              individual technical activities. They need clear leadership,
              informed decision-making, defined accountability, and a
              coordinated approach to managing information security.
            </p>

            <p>
              PAKNS provides Virtual CISO advisory and security program
              services to help organizations establish this direction. We
              work alongside management and relevant teams to shape security
              priorities, guide risk management, and support the development
              of a sustainable security governance framework.
            </p>

            <div className="vciso-intro-signature">
              <span />
              <strong>SECURITY LEADERSHIP. ALIGNED WITH BUSINESS.</strong>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — WHAT WE DO */}
      <section className="vciso-capabilities" id="vciso-capabilities">
        <div className="vciso-container">
          <div className="vciso-section-heading">
            <div>
              <SectionEyebrow>WHAT WE DO</SectionEyebrow>
              <h2>
                Strategic Security.
                <br />
                <em>Practical Leadership.</em>
              </h2>
            </div>

            <p>
              Our vCISO services bring together leadership, strategy, risk
              management, and ongoing program oversight under a coordinated
              security approach.
            </p>
          </div>

          <div className="vciso-capabilities-layout">
            <div className="vciso-capability-list">
              {capabilities.map((item) => (
                <article className="vciso-capability-item" key={item.number}>
                  <div className="vciso-capability-number">
                    {item.number}
                  </div>

                  <div className="vciso-capability-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <ul>
                      {item.responsibilities.map((responsibility) => (
                        <li key={responsibility}>
                          <span>+</span>
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="vciso-capability-mark">
                    <ArrowIcon />
                  </div>
                </article>
              ))}
            </div>

            <aside className="vciso-capability-visual">
              <div className="vciso-capability-image">
                <div className="vciso-image-overlay" />

                <div className="vciso-image-caption">
                  <span>SECURITY PROGRAMS</span>
                  <h3>
                    A Clearer View of
                    <br />
                    Your Security Priorities.
                  </h3>
                  <p>
                    Leadership and governance that bring your security
                    initiatives together.
                  </p>
                </div>
              </div>

              <div className="vciso-visual-note">
                <div className="vciso-visual-note-icon">
                  <ShieldIcon />
                </div>
                <div>
                  <strong>Security with direction</strong>
                  <span>Governance · Risk · Strategy</span>
                </div>
              </div>

              <div className="vciso-visual-index">
                <span>PAKNS</span>
                <strong>02 / 04</strong>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 4 — ENGAGEMENT APPROACH */}
      <section className="vciso-approach">
        <div className="vciso-container">
          <div className="vciso-approach-heading">
            <div>
              <SectionEyebrow>OUR ENGAGEMENT MODEL</SectionEyebrow>
              <h2>
                From Understanding
                <br />
                to <em>Ongoing Governance.</em>
              </h2>
            </div>

            <p>
              A structured engagement model that starts with understanding
              your environment and evolves into strategic direction and
              continuous security oversight.
            </p>
          </div>

          <div className="vciso-process">
            <div className="vciso-process-track">
              <div className="vciso-process-track-fill" />
            </div>

            {engagementStages.map((stage) => (
              <article className="vciso-process-step" key={stage.number}>
                <div className="vciso-process-node">
                  <span>{stage.number}</span>
                </div>

                <div className="vciso-process-content">
                  <span className="vciso-process-label">
                    PHASE {stage.number}
                  </span>
                  <h3>{stage.title}</h3>
                  <strong>{stage.subtitle}</strong>
                  <p>{stage.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — VALUE / OUTCOMES */}
      <section className="vciso-outcomes">
        <div className="vciso-outcomes-bg" />
        <div className="vciso-outcomes-overlay" />

        <div className="vciso-container vciso-outcomes-inner">
          <div className="vciso-outcomes-heading">
            <SectionEyebrow light>
              THE VALUE OF STRATEGIC SECURITY
            </SectionEyebrow>

            <h2>
              Better Direction.
              <br />
              <em>Stronger Governance.</em>
            </h2>

            <p>
              A well-governed security program gives leadership the structure
              and visibility needed to make informed decisions and improve
              security over time.
            </p>
          </div>

          <div className="vciso-outcomes-grid">
            {outcomes.map((outcome) => (
              <article className="vciso-outcome-item" key={outcome.number}>
                <span className="vciso-outcome-number">
                  {outcome.number}
                </span>

                <div className="vciso-outcome-line" />

                <h3>{outcome.title}</h3>
                <p>{outcome.description}</p>

                <span className="vciso-outcome-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HomeCTA
  eyebrow="STRENGTHEN YOUR SECURITY LEADERSHIP"
  title="Is Your Organization's Security Strategy Ready for What's Next?"
  description="From Virtual CISO leadership and security strategy to risk management, compliance, and ongoing program governance, PAKNS can help you build a structured security program aligned with your business objectives."
  primaryText="Discuss Your Security Needs"
  primaryHref="/contact"
  secondaryText="Explore Our Services"
  secondaryHref="#vciso-capabilities"
/>

    </main>
  );
}
