
import React from "react";
import { Link } from "react-router-dom";
import HomeCTA from "../../components/Home/CTA";

const capabilities = [
  {
    number: "01",
    title: "vCISO Program Implementation & Managed Services",
    description:
      "Gain experienced cybersecurity leadership without the cost of maintaining a full-time CISO. PakNS provides strategic direction, security governance, program oversight, and ongoing advisory support.",
    responsibilities: [
      "Cybersecurity strategy and roadmap development",
      "Information security policies, procedures, and governance",
      "Security program implementation and management",
      "Executive-level security reporting and performance monitoring",
      "Cybersecurity risk and compliance oversight",
      "Incident response and business resilience advisory",
      "Security awareness and stakeholder engagement",
    ],
  },
  {
    number: "02",
    title: "ISMS Implementation – ISO/IEC 27001",
    description:
      "Establish a structured Information Security Management System aligned with ISO/IEC 27001. We support the implementation lifecycle, from initial assessment and planning to operationalization and certification readiness.",
    responsibilities: [
      "ISMS gap assessment and implementation planning",
      "Definition of ISMS scope and context",
      "Information security risk assessment and treatment",
      "Development of policies, procedures, and documentation",
      "Statement of Applicability (SoA) development",
      "Implementation and monitoring of security controls",
      "Internal audit and management review support",
      "Certification readiness assessment",
    ],
  },
  {
    number: "03",
    title: "Connect with Experienced PECB Auditors",
    description:
      "Connect with experienced professionals from the PECB auditor network for management system audits, compliance assessments, and certification-readiness initiatives. We help identify auditing expertise relevant to your industry, standards, and audit requirements.",
    responsibilities: [
      "ISO/IEC 27001 management system audits",
      "ISO 22301 management system audits",
      "ISO 9001 and other relevant standards",
      "Pre-certification assessments",
      "Gap identification before external certification audits",
      "Independent assessment of existing management system practices",
    ],
  },
  {
    number: "04",
    title: "Cybersecurity Gap Assessment",
    description:
      "Understand how current cybersecurity practices compare with applicable standards, regulatory requirements, and industry best practices. We identify weaknesses and provide a practical improvement roadmap.",
    responsibilities: [
      "ISO/IEC 27001 ISMS gap assessment",
      "NIST Cybersecurity Framework (CSF) assessment",
      "Regulatory assessments including PISF, NCA, SAMA, and others",
      "Security policies and control maturity review",
      "Technical and organizational control evaluation",
      "Prioritized remediation roadmap",
      "Management reporting and recommendations",
    ],
  },
  {
    number: "05",
    title: "Information Security Risk Assessment",
    description:
      "Identify, evaluate, and prioritize information security risks that could affect business operations, information assets, and technology infrastructure.",
    responsibilities: [
      "Information asset identification and classification",
      "Threat and vulnerability identification",
      "Risk analysis and evaluation",
      "Risk treatment planning",
      "Risk register development and maintenance",
      "Third-party and supplier security risk assessment",
      "Residual risk evaluation and reporting",
    ],
  },
  {
    number: "06",
    title: "Cybersecurity & AI Governance & Compliance",
    description:
      "Strengthen cybersecurity and AI governance through structured frameworks, policies, risk management, regulatory compliance, and effective control implementation.",
    responsibilities: [
      "Information security policies and governance frameworks",
      "AI governance frameworks and management systems (ISO/IEC 42001)",
      "Cybersecurity regulatory compliance advisory",
      "AI risk assessment and impact assessment",
      "Security and AI control design and implementation",
      "Supplier and third-party security and AI risk governance",
      "Internal audits, compliance reviews, and continual improvement",
    ],
  },
];

const engagementStages = [
  {
    number: "01",
    title: "Assess",
    subtitle: "Understand the current position",
    description:
      "Evaluate the existing security posture, business requirements, risks, and compliance obligations.",
  },
  {
    number: "02",
    title: "Design",
    subtitle: "Define a practical direction",
    description:
      "Develop a cybersecurity strategy, governance framework, implementation roadmap, and control requirements.",
  },
  {
    number: "03",
    title: "Implement",
    subtitle: "Put the program into practice",
    description:
      "Support the implementation of security policies, processes, technical controls, and management systems.",
  },
  {
    number: "04",
    title: "Monitor & Improve",
    subtitle: "Sustain and strengthen security",
    description:
      "Provide ongoing oversight, performance reviews, risk monitoring, and continual improvement recommendations.",
  },
];

const outcomes = [
  {
    number: "01",
    title: "Strategic Expertise",
    description:
      "Combining technology, cybersecurity, GRC, and operational resilience experience.",
  },
  {
    number: "02",
    title: "Practical Implementation",
    description:
      "Focusing on actionable solutions rather than documentation alone.",
  },
  {
    number: "03",
    title: "International Standards",
    description:
      "Aligning security programs with recognized frameworks and standards.",
  },
  {
    number: "04",
    title: "Business Alignment",
    description:
      "Connecting cybersecurity priorities with organizational objectives and risk appetite.",
  },
  {
    number: "05",
    title: "Ongoing Advisory",
    description:
      "Supporting organizations beyond initial assessments and implementation.",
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
              vCISO & CYBERSECURITY ADVISORY SERVICES
            </SectionEyebrow>

            <h1>
              Strategic Security Leadership.
              <br />
              <span>Practical Implementation.</span>
              <br />
              Continuous Improvement.
            </h1>

            <p>
              vCISO leadership, cybersecurity consultancy, and managed security program implementation to help organizations establish, strengthen, and maintain effective information security capabilities.
            </p>

            <div className="vciso-hero-actions">
              <Link to="/contact" className="vciso-btn vciso-btn-primary">
                Start a Conversation <ArrowIcon />
              </Link>

              <a href="#vciso-capabilities" className="vciso-text-link">
                Explore Our Capabilities <span>↓</span>
              </a>
            </div>

            <div className="vciso-hero-trust">
              <span>STRATEGIC CYBERSECURITY ADVISORY</span>
              <i />
              <span>PRACTICAL IMPLEMENTATION</span>
              <i />
              <span>CONTINUOUS IMPROVEMENT</span>
            </div>
          </div>

          <div className="vciso-hero-side">
            <div className="vciso-hero-side-line" />
            <span>CYBERSECURITY ADVISORY</span>
            <strong>Leadership. Implementation. Improvement.</strong>
          </div>
        </div>

        <div className="vciso-hero-bottom">
          <div className="vciso-container vciso-hero-bottom-inner">
            <div>
              <span>01</span>
              <strong>vCISO SERVICES</strong>
            </div>
            <div>
              <span>02</span>
              <strong>ISO 27001 / ISMS</strong>
            </div>
            <div>
              <span>03</span>
              <strong>RISK & COMPLIANCE</strong>
            </div>
            <div>
              <span>04</span>
              <strong>AI GOVERNANCE</strong>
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
            <SectionEyebrow>CYBERSECURITY ADVISORY</SectionEyebrow>

            <h2>
              Build a Stronger
              <em> Security Foundation.</em>
            </h2>

            <div className="vciso-intro-index">
              PAKNS ADVISORY / 01
            </div>
          </div>

          <div className="vciso-intro-copy">
            <div className="vciso-quote-mark">“</div>

            <h3>
              Organizations need more than technical security controls to manage today's evolving cyber risks.
            </h3>

            <p>
              They need effective leadership, structured governance, risk-based security programs, and continuous oversight.
            </p>

            <p>
              Pakistan Network Solutions (PakNS) provides virtual CISO (vCISO), cybersecurity consultancy, and managed security program implementation services. Our primary focus is ongoing cybersecurity leadership through vCISO managed services and structured Information Security Management Systems (ISMS) aligned with ISO/IEC 27001. We complement these core offerings with cloud security assessments, cybersecurity risk assessments, compliance reviews, and governance advisory services. We work with management teams, IT departments, and business stakeholders to align cybersecurity initiatives with business objectives, regulatory requirements, and recognized international standards.
            </p>

            <div className="vciso-intro-signature">
              <span />
              <strong>CYBERSECURITY ADVISORY. ALIGNED WITH BUSINESS.</strong>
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
                Cybersecurity Advisory.
                <br />
                <em>Managed Security Programs.</em>
              </h2>
            </div>

            <p>
              PakNS combines vCISO managed services, ISO/IEC 27001 ISMS implementation, auditor-network connections, cybersecurity assessments, and cybersecurity and AI governance to help organizations build and maintain effective security programs.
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
                  <span>CYBERSECURITY ADVISORY</span>
                  <h3>
                    A Stronger, More
                    <br />
                    Resilient Security Program.
                  </h3>
                  <p>
                    Practical advisory and managed services that strengthen your security capabilities.
                  </p>
                </div>
              </div>

              <div className="vciso-visual-note">
                <div className="vciso-visual-note-icon">
                  <ShieldIcon />
                </div>
                <div>
                  <strong>Security built around your business</strong>
                  <span>vCISO · ISMS · Compliance</span>
                </div>
              </div>

              <div className="vciso-visual-index">
                <span>PAKNS</span>
                <strong>03 / 06</strong>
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
              <SectionEyebrow>OUR APPROACH</SectionEyebrow>
              <h2>
                From Assessment
                <br />
                to <em>Continuous Improvement.</em>
              </h2>
            </div>

            <p>
              We follow a structured approach to move from identifying security weaknesses to establishing and maintaining effective cybersecurity programs.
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
              WHY CHOOSE PAKNS?
            </SectionEyebrow>

            <h2>
              Strategic Expertise.
              <br />
              <em>Practical Security Solutions.</em>
            </h2>

            <p>
              We combine cybersecurity, governance, risk, and technology expertise with practical implementation and ongoing advisory support, aligned with recognized international standards and business objectives.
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
        eyebrow="LET’S STRENGTHEN YOUR CYBERSECURITY POSTURE"
        title="Let’s Strengthen Your Cybersecurity Posture"
        description="PakNS can help you move forward with confidence. Connect with our team to discuss your cybersecurity requirements and explore the right advisory or managed service for your organization."
        primaryText="Start a Conversation"
        primaryHref="/contact"
        secondaryText="Explore Our Services"
        secondaryHref="#vciso-capabilities"
      />

    </main>
  );
}
