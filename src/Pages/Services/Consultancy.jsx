import { Link } from "react-router-dom";
import HomeCTA from "../../components/Home/CTA";


const services = [
  {
    number: "01",
    icon: "continuity",
    tag: "ISO 22301:2019 | BUSINESS CONTINUITY",
    title: "Business Continuity Management System (BCMS) Implementation",
    description:
      "Business disruptions can significantly affect operations, service delivery, financial performance and stakeholder confidence. PakNS helps organizations establish, implement and maintain a structured Business Continuity Management System aligned with ISO 22301:2019. We identify critical business activities, assess disruption risks and develop practical strategies to maintain essential products and services.",
    points: [
      "BCMS governance and gap analysis",
      "Business Impact Analysis (BIA)",
      "Business continuity risk assessment",
      "Continuity strategy development",
      "Business continuity plans and documentation",
      "Testing, exercising and continual improvement",
    ],
    outcome:
      "A practical and sustainable BCMS that helps prepare for, respond to and recover from disruptive incidents while maintaining critical operations.",
    className: "consultancy-bcms",
    image: "/images/bcms.jpg",
  },
  {
    number: "02",
    icon: "shield",
    tag: "IT/OT CYBER RESILIENCE | ISA/IEC 62443",
    title: "IT/OT Cyber Resilience",
    description:
      "The convergence of Information Technology (IT) and Operational Technology (OT) requires an integrated approach to cybersecurity, continuity and operational resilience. PakNS helps organizations protect critical business functions and industrial control environments through structured assessment, governance, security controls and recovery planning aligned with ISO 22301 and the ISA/IEC 62443 series.",
    points: [
      "Critical IT/OT asset identification and cyber risk assessment",
      "Cybersecurity governance, policies and actionable roadmaps",
      "Network architecture and segmentation",
      "Business continuity, incident response and recovery",
      "Crisis management and communication",
      "Supplier resilience, awareness, testing and improvement",
    ],
    outcome:
      "Stronger cybersecurity and operational resilience while protecting the availability, integrity and safety of critical operational systems.",
    className: "consultancy-ot-resilience",
    image: "/images/ot-resilience.jpg",
  },
];

const engagementSteps = [
  {
    number: "01",
    title: "Assess",
    description:
      "Evaluate existing business continuity arrangements, IT/OT cybersecurity posture, organizational risks and applicable requirements.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Develop the BCMS framework, cybersecurity governance structure, resilience strategies, policies and implementation roadmap.",
  },
  {
    number: "03",
    title: "Implement",
    description:
      "Support the implementation of business continuity plans, recovery procedures, cybersecurity controls and operational processes.",
  },
  {
    number: "04",
    title: "Validate",
    description:
      "Conduct assessments, tabletop exercises, simulations, recovery testing and control-effectiveness reviews.",
  },
  {
    number: "05",
    title: "Improve",
    description:
      "Monitor performance, address identified gaps, review changing risks and support continual improvement.",
  },
];

const outcomes = [
  {
    number: "01",
    title: "Integrated Business & Technology Resilience",
    description:
      "Bring together business continuity, cybersecurity, IT governance and operational resilience to address organizational risks.",
    image: "/images/critical-op.webp",
  },
  {
    number: "02",
    title: "International Standards Alignment",
    description:
      "Apply recognized standards and frameworks, including ISO 22301, ISO 27001, ISO 31000 and ISA/IEC 62443.",
    image: "/images/recovery.jpg",
  },
  {
    number: "03",
    title: "Practical Implementation Experience",
    description:
      "Focus on practical solutions, operational requirements and implementation outcomes rather than documentation alone.",
    image: "/images/it-ot.jpg",
  },
  {
    number: "04",
    title: "IT/OT Security Understanding",
    description:
      "Balance cybersecurity requirements with the availability, reliability and safety needs of industrial environments.",
    image: "/images/readiness.jpg",
  },
  {
    number: "05",
    title: "End-to-End Consulting Support",
    description:
      "Support organizations from initial assessments and strategy development through implementation, testing and continual improvement.",
    image: "/images/crisis-management.jpg",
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
              BUSINESS CONTINUITY & CYBER RESILIENCE
            </div>

            <h1>
              Build Resilient Organizations.
              <span>Prepare for Disruption. Recover with Confidence.</span>
            </h1>

            <p>
              Disruptions can affect technology, people and essential business
              operations. PAKNS helps organizations develop structured business
              continuity, disaster recovery and operational resilience programs
              to prepare for disruption and strengthen recovery capabilities.
            </p>

            <div className="consultancy-hero-actions">
              <a href="#consultancy-services" className="consultancy-button-primary">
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
                BUSINESS CONTINUITY
              </div>
              <div>
                <span className="proof-dot" />
                IT/OT CYBER RESILIENCE
              </div>
              <div>
                <span className="proof-dot" />
                OPERATIONAL RESILIENCE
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
            <div className="consultancy-intro-topline">
              <div className="consultancy-eyebrow">
                <span />
                BUSINESS CONTINUITY. CYBERSECURITY. OPERATIONAL RESILIENCE.
              </div>
              <span className="consultancy-intro-index">01 / BUSINESS RESILIENCE</span>
            </div>

            <div className="consultancy-intro-main">
              <div className="consultancy-intro-heading">
                <h2>
                  Building Resilient
                  <span>Organizations.</span>
                  <strong>Before Disruption Strikes.</strong>
                </h2>
                <div className="consultancy-intro-heading-line">
                  <span />
                  <span />
                </div>
              </div>

              <div className="consultancy-intro-copy">
                <div className="consultancy-intro-lead-wrap">
                  <span className="consultancy-intro-quote">“</span>
                  <p className="consultancy-intro-lead">
                    Resilience is built by understanding critical operations, preparing for disruption and strengthening the ability to recover.
                  </p>
                </div>
                <p>
                  At Pakistan Network Solutions (PakNS), we help organizations strengthen operational resilience through structured Business Continuity Management Systems (BCMS) and comprehensive IT/OT Cyber Resilience programs. Our consultancy combines international standards, industry best practices and practical implementation expertise.
                </p>
                <p>
                  We support organizations throughout their resilience journey—from initial assessments and strategy development to implementation, testing, monitoring and continual improvement. Our integrated approach helps organizations anticipate disruptions, manage risks, protect critical operations and recover effectively.
                </p>
              </div>
            </div>

            <div className="consultancy-intro-pillars">
              <article className="consultancy-intro-pillar">
                <span className="consultancy-intro-pillar-number">01</span>
                <div className="consultancy-intro-pillar-icon" aria-hidden="true">↗</div>
                <div>
                  <h3>Prepare with Clarity</h3>
                  <p>Identify critical activities, assess disruption risks and establish practical continuity strategies.</p>
                </div>
              </article>
              <article className="consultancy-intro-pillar">
                <span className="consultancy-intro-pillar-number">02</span>
                <div className="consultancy-intro-pillar-icon" aria-hidden="true">⌁</div>
                <div>
                  <h3>Protect What Matters</h3>
                  <p>Strengthen business processes, technology environments and essential operational capabilities.</p>
                </div>
              </article>
              <article className="consultancy-intro-pillar">
                <span className="consultancy-intro-pillar-number">03</span>
                <div className="consultancy-intro-pillar-icon" aria-hidden="true">⟳</div>
                <div>
                  <h3>Recover with Confidence</h3>
                  <p>Build response, recovery and improvement capabilities that keep your organization moving.</p>
                </div>
              </article>
            </div>

            <div className="consultancy-intro-signature">
              <span className="consultancy-intro-signature-line" />
              <span>PREPAREDNESS. PROTECTION. RECOVERY.</span>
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
                OUR CORE CONSULTING SERVICES
              </div>

              <h2>
                Continuity for Business.
                <span>Resilience for Technology.</span>
              </h2>
            </div>

            <p>
              Our consulting services combine business continuity management and IT/OT cybersecurity to help protect critical functions, industrial environments and essential services.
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
                OUR CONSULTING & IMPLEMENTATION APPROACH
              </div>

              <h2>
                A Structured Path
                <span>To Lasting Resilience.</span>
              </h2>

            </div>

            <p>
              We follow a structured and practical methodology to help organizations develop sustainable business continuity and cybersecurity capabilities—from initial assessment through validation and continual improvement.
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
                      {index >= 3 && (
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
              <span>OUR METHODOLOGY</span>
              <strong>Assess. Implement. Validate. Improve.</strong>
            </div>

            <div className="consultancy-approach-footer-process">
              <span>Assess</span>
              <i>→</i>
              <span>Design</span>
              <i>→</i>
              <span>Implement</span>
              <i>→</i>
              <span>Validate</span>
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
                WHY CHOOSE PAKNS?
              </div>

              <h2>
                An Integrated Approach.
                <span>Practical Resilience.</span>
              </h2>

              <p>
                We combine international standards alignment, practical implementation experience and an understanding of both business and industrial technology environments. From assessment to continual improvement, we help turn resilience objectives into actionable organizational capabilities.
              </p>

              <Link to="/contact" className="consultancy-text-link">
                Explore Our Consulting Approach <span>↗</span>
              </Link>

              <div className="consultancy-outcomes-note">
                <span className="consultancy-outcomes-note-line" />
                <span>INTEGRATED EXPERTISE. PRACTICAL IMPLEMENTATION.</span>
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



      {/* INDUSTRIES WE SUPPORT */}
      <section className="consultancy-industries">
        <div className="consultancy-container">
          <div className="consultancy-industries-heading">
            <div>
              <div className="consultancy-eyebrow">
                <span />
                INDUSTRIES WE SUPPORT
              </div>
              <h2>
                Resilience for
                <span>Business-Critical Environments.</span>
              </h2>
            </div>
            <p>
              Our consulting services are designed for organizations operating
              in business-critical and technology-dependent environments.
            </p>
          </div>

          <div className="consultancy-industries-grid">
            {[
              "Oil & Gas and Petroleum",
              "Energy and Utilities",
              "Manufacturing and Industrial Processing",
              "Financial Services and Banking",
              "Telecommunications",
              "Transportation and Logistics",
              "Government and Critical Infrastructure",
              "Technology and Professional Services",
            ].map((industry, index) => (
              <div className="consultancy-industry-item" key={industry}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{industry}</strong>
                <i>↗</i>
              </div>
            ))}
          </div>

          <div className="consultancy-standards">
            <span>STANDARDS & FRAMEWORKS</span>
            <div>
              <strong>ISO 22301</strong>
              <strong>ISO 27001</strong>
              <strong>ISO 31000</strong>
              <strong>ISA/IEC 62443</strong>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <HomeCTA
        eyebrow="BUSINESS CONTINUITY & CYBER RESILIENCE"
        title="Is Your Organization Prepared for the Unexpected?"
        description="Whether you are establishing a Business Continuity Management System, strengthening IT/OT cybersecurity or developing an integrated Cyber Resilience Program, PakNS can help you build a structured and sustainable approach. Contact us to discuss the right approach for your organization."
        primaryText="Discuss Your Requirements"
        primaryHref="/contact"
        secondaryText="Explore Our Programs"
        secondaryHref="#consultancy-services"
      />
    </div>
  );
}

export default Consultancy;