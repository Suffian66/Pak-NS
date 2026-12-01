import { Link } from "react-router-dom";
import HomeCTA from "../../components/Home/CTA";


const services = [
  {
    number: "01",
    icon: "continuity",
    tag: "BUSINESS CONTINUITY MANAGEMENT",
    title: "Business Continuity Management (BCMS)",
    description:
      "A resilient organization needs a structured approach to maintaining critical activities when disruption occurs. We help organizations establish and strengthen Business Continuity Management Systems, using recognized practices and ISO 22301 as a reference for building a coordinated continuity program.",
    points: [
      "Business Impact Analysis (BIA) and critical activity identification",
      "Business continuity risk assessment",
      "Continuity strategies and recovery options",
      "Business continuity plans, procedures and documentation",
      "Roles, responsibilities and governance arrangements",
      "BCMS implementation, review and improvement support",
    ],
    outcome:
      "A structured continuity program that helps protect critical business activities during disruption.",
    className: "consultancy-bcms",
    image: "/images/bcms.jpg",
  },
  {
    number: "02",
    icon: "infrastructure",
    tag: "IT DISASTER RECOVERY",
    title: "IT Disaster Recovery & Technology Resilience",
    description:
      "Technology disruptions can interrupt essential services, affect business processes and impact customer commitments. We help organizations assess their technology recovery needs and develop practical disaster recovery arrangements for critical IT systems, infrastructure and digital services.",
    points: [
      "Identification of critical IT systems and dependencies",
      "IT disaster recovery planning and documentation",
      "Recovery priorities and recovery objective definition",
      "Backup, restoration and recovery strategy reviews",
      "IT service continuity and infrastructure resilience",
      "Disaster recovery testing and improvement recommendations",
    ],
    outcome:
      "Better-prepared IT environments with clearer recovery priorities and coordinated restoration arrangements.",
    className: "consultancy-it-resilience",
    image: "/images/it-recovery.jpg",
  },
  {
    number: "03",
    icon: "shield",
    tag: "OT & OPERATIONAL RESILIENCE",
    title: "OT & Operational Resilience",
    description:
      "For organizations dependent on industrial and operational technology, disruption can affect essential processes, facilities and service delivery. We help identify operational dependencies and develop resilience approaches that consider the relationship between OT environments, supporting IT systems, people, facilities and critical processes.",
    points: [
      "Identification of critical operational processes and dependencies",
      "OT environment and operational continuity assessments",
      "IT and OT interdependency analysis",
      "Operational disruption and recovery planning",
      "Coordination of technology and business recovery arrangements",
      "Resilience improvement recommendations for critical operations",
    ],
    outcome:
      "A more connected approach to protecting operational processes and technology-dependent services.",
    className: "consultancy-ot-resilience",
    image: "/images/ot-resilience.jpg",
  },
  {
    number: "04",
    icon: "governance",
    tag: "CRISIS MANAGEMENT & ASSURANCE",
    title: "Crisis Management, Exercising & Assurance",
    description:
      "Plans are most valuable when people understand how to use them. We help organizations strengthen their response arrangements through crisis management planning, awareness, exercises and structured reviews that help identify gaps and improve readiness.",
    points: [
      "Crisis management frameworks and response arrangements",
      "Crisis roles, responsibilities and escalation procedures",
      "Business continuity and disaster recovery exercises",
      "Tabletop scenarios and response simulations",
      "Plan reviews and readiness assessments",
      "Lessons learned and continual improvement planning",
    ],
    outcome:
      "More coordinated response arrangements and a stronger understanding of organizational readiness.",
    className: "consultancy-crisis",
    image: "/images/crisis-management.jpg",
  },
];

const engagementSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We understand your business operations, critical services, IT and OT environments, organizational priorities and existing continuity arrangements.",
  },
  {
    number: "02",
    title: "Analyze",
    description:
      "We assess business impacts, operational dependencies, disruption risks and recovery requirements to identify gaps and priorities.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "We develop practical continuity, disaster recovery and resilience strategies, supported by plans, procedures and clear responsibilities.",
  },
  {
    number: "04",
    title: "Validate & Improve",
    description:
      "We support awareness, exercises, reviews and improvement activities to help strengthen preparedness and keep resilience arrangements relevant.",
  },
];

const outcomes = [
  {
    number: "01",
    title: "Continuity of Critical Operations",
    description:
      "Identify essential business activities and establish arrangements to help maintain or recover them when disruption occurs.",
    image: "/images/critical-op.webp",
  },
  {
    number: "02",
    title: "Stronger IT Recovery Readiness",
    description:
      "Improve visibility of technology dependencies, recovery priorities and disaster recovery arrangements.",
    image: "/images/recovery.jpg",
  },
  {
    number: "03",
    title: "Connected IT & OT Resilience",
    description:
      "Consider the relationships between business processes, IT services and operational technology environments.",
    image: "/images/it-ot.jpg",
  },
  {
    number: "04",
    title: "Greater Organizational Preparedness",
    description:
      "Build awareness, clarify response responsibilities and use exercises and reviews to identify improvement opportunities.",
    image: "/images/readiness.jpg",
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
      BUSINESS CONTINUITY & RESILIENCE PROGRAMS
    </div>

    <h1>
      Keep Critical Operations Running.
      <span>Build Resilience Across IT & OT.</span>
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
        IT DISASTER RECOVERY
      </div>
      <div>
        <span className="proof-dot" />
        OT RESILIENCE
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
      
      <div className="consultancy-eyebrow">
        <span />
        PREPARED FOR DISRUPTION. BUILT FOR RESILIENCE.
      </div>

      <div className="consultancy-intro-heading-main">
        <span className="consultancy-intro-index">01 / OUR APPROACH</span>

        <h2>
          Protect What
          <span>Matters Most.</span>
          <strong>Prepare for</strong>
          <strong>What Comes Next.</strong>
        </h2>

        <div className="consultancy-intro-heading-line">
          <span />
          <span />
        </div>
      </div>


      {/* RIGHT: INTRODUCTION */}
      <div className="consultancy-intro-copy">
        
        <div className="consultancy-intro-lead-wrap">
          <span className="consultancy-intro-quote">“</span>

          <p className="consultancy-intro-lead">
            Business resilience begins with knowing what matters most
            and being prepared when the unexpected happens.
          </p>
        </div>

        <p>
          At Pakistan Network Solutions (PAKNS), we help organizations
          strengthen their ability to anticipate, respond to and recover
          from disruptions. Our focus is on building structured Business
          Continuity and Resilience Programs that address business
          operations, technology services and critical dependencies.
        </p>

        <p>
          From Business Continuity Management Systems and IT disaster
          recovery to OT and operational resilience, we bring together
          business and technology perspectives to help organizations
          develop coordinated plans, clarify recovery responsibilities
          and improve their preparedness for disruption.
        </p>

        <div className="consultancy-intro-signature">
          <span className="consultancy-intro-signature-line" />
          <span>PREPAREDNESS. CONTINUITY. RESILIENCE.</span>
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
                OUR RESILIENCE PROGRAMS
              </div>

              <h2>
                Prepare for Disruption.
                <span>Protect Business Operations.</span>
              </h2>
            </div>

            <p>
              A connected approach to business continuity, IT disaster
              recovery, OT resilience and crisis management. We help
              organizations address critical dependencies and strengthen
              their ability to respond and recover.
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
          BUILDING ORGANIZATIONAL RESILIENCE
        </div>

        <h2>
          From Risk Awareness
          <span>To Recovery Readiness.</span>
        </h2>

      </div>

        <p>
          Resilience requires more than documented plans. Our approach
          connects business impact analysis, recovery strategies and
          practical validation to help organizations build and improve
          their continuity capabilities.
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
        <strong>Resilience through preparation.</strong>
      </div>

      <div className="consultancy-approach-footer-process">
        <span>Understand</span>
        <i>→</i>
        <span>Analyze</span>
        <i>→</i>
        <span>Design</span>
        <i>→</i>
        <span>Validate</span>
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
          THE VALUE OF RESILIENCE
        </div>

        <h2>
          Prepared for Disruption.
          <span>Ready to Recover.</span>
        </h2>

        <p>
          Resilience is about protecting the activities, services and
          systems your organization depends on. A structured approach
          helps improve preparedness, clarify responsibilities and
          support a more coordinated response when disruption occurs.
        </p>

        <Link to="/contact" className="consultancy-text-link">
          Strengthen Your Resilience <span>↗</span>
        </Link>

        <div className="consultancy-outcomes-note">
          <span className="consultancy-outcomes-note-line" />
          <span>BUILDING READINESS. SUPPORTING RECOVERY.</span>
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


      {/* FINAL CTA */}
      
        <HomeCTA
          eyebrow="BUILD YOUR RESILIENCE"
          title="Is Your Organization Prepared for Disruption?"
          description="From business continuity and IT disaster recovery to OT and operational resilience, PAKNS can help you develop a structured approach to protecting critical operations and strengthening recovery readiness."
          primaryText="Discuss Your Requirements"
          primaryHref="/contact"
          secondaryText="Explore Our Programs"
          secondaryHref="#consultancy-services"
        />
    </div>
  );
}

export default Consultancy;
