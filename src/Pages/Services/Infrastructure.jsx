import { Link } from "react-router-dom";
import HomeCTA from "../../components/Home/CTA";


const services = [
  {
    number: "01",
    icon: "recovery",
    title: "Disaster Recovery Site Implementation",
    intro:
      "Prepare your business to recover when unexpected disruptions affect critical IT systems.",
    details: [
      "Disaster recovery environment planning",
      "Recovery infrastructure setup",
      "Backup and recovery configuration",
      "Recovery readiness and testing support",
    ],
    image: "/images/disaster-recovery.jpg"
  },
  {
    number: "02",
    icon: "cloud",
    title: "Cloud Services & Migration",
    intro:
      "Make your technology environment more flexible with professional cloud administration and migration support.",
    details: [
      "Cloud environment planning and setup",
      "Migration of systems and workloads",
      "Cloud infrastructure administration",
      "Configuration and ongoing optimization",
    ],
    image: "/images/cloud-migration.avif"
  },
  {
    number: "03",
    icon: "virtual",
    title: "Virtualization Solutions",
    intro:
      "Improve infrastructure utilization through the installation and configuration of virtual machines.",
    details: [
      "Virtualization environment setup",
      "Virtual machine installation",
      "Resource allocation and configuration",
      "Virtual infrastructure management support",
    ],
    image: "/images/virtualisation.webp"
  },
  {
    number: "04",
    icon: "server",
    title: "IT Systems & Server Implementation",
    intro:
      "Establish a dependable server environment that supports your organization's applications, users and daily operations.",
    details: [
      "Server installation and configuration",
      "Operating system and service setup",
      "Server environment administration",
      "Infrastructure maintenance support",
    ],
    image: "/images/servers-tech.webp"
  },
  {
    number: "05",
    icon: "security",
    title: "Network Security Implementation",
    intro:
      "Strengthen your network environment with security measures designed to protect business systems and connectivity.",
    details: [
      "Network security architecture and setup",
      "Security device and control configuration",
      "Network access and protection measures",
      "Security review and improvement support",
    ],
    image: "/images/network-security.webp"
  },
  {
    number: "06",
    icon: "siem",
    title: "SIEM Deployment",
    intro:
      "Implement centralized security monitoring to gain visibility into your IT environment, detect potential threats, and improve security incident response.",
    details: [
      "SIEM platform installation and configuration",
      "Log collection, correlation, and monitoring",
      "Security use cases, alerts, and dashboard configuration",
      "Threat detection and incident monitoring support",
    ],
    image: "/images/siem.jpg"
  },
];

const capabilities = [
  {
    number: "01",
    title: "Reliable Infrastructure",
    text: "Build a stable technology foundation that supports everyday business operations.",
  },
  {
    number: "02",
    title: "Business Continuity",
    text: "Prepare infrastructure and recovery arrangements for unexpected interruptions.",
  },
  {
    number: "03",
    title: "Scalable Environments",
    text: "Adopt cloud and virtualization capabilities that can evolve with your requirements.",
  },
  {
    number: "04",
    title: "Secure Connectivity",
    text: "Improve the protection and management of your organization's network environment.",
  },
];

function InfrastructureIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const drawings = {
    recovery: (
      <>
        <path d="M20 7v5h-5" />
        <path d="M4 17v-5h5" />
        <path d="M5.6 9a7 7 0 0 1 11.7-2L20 12" />
        <path d="M18.4 15a7 7 0 0 1-11.7 2L4 12" />
        <path d="M12 8v4l2.5 1.5" />
      </>
    ),
    cloud: (
      <>
        <path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.2 4.2 0 0 0 7 18Z" />
        <path d="M12 12v8" />
        <path d="m9 15 3-3 3 3" />
      </>
    ),
    virtual: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
        <path d="m9 8 3-2 3 2v4l-3 2-3-2z" />
      </>
    ),
    server: (
      <>
        <rect x="4" y="3" width="16" height="7" rx="1.5" />
        <rect x="4" y="14" width="16" height="7" rx="1.5" />
        <path d="M8 6.5h.01M8 17.5h.01M12 6.5h5M12 17.5h5" />
      </>
    ),
    security: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
      {drawings[type] || drawings.server}
    </svg>
  );
}

function InfrastructureVisual() {
  return (
    <div className="infra-visual">
      <div className="infra-visual-glow" />
      <div className="infra-orbit infra-orbit-one" />
      <div className="infra-orbit infra-orbit-two" />

      <div className="infra-core">
        <div className="infra-core-icon">
          <InfrastructureIcon type="server" />
        </div>
        <span>IT INFRASTRUCTURE</span>
        <strong>Connected. Secure. Resilient.</strong>
      </div>

      <div className="infra-node infra-node-cloud">
        <span className="infra-node-icon">
          <InfrastructureIcon type="cloud" />
        </span>
        <div>
          <small>01 / CLOUD</small>
          <strong>Cloud Services</strong>
        </div>
      </div>

      <div className="infra-node infra-node-security">
        <span className="infra-node-icon">
          <InfrastructureIcon type="security" />
        </span>
        <div>
          <small>02 / SECURITY</small>
          <strong>Network Protection</strong>
        </div>
      </div>

      <div className="infra-node infra-node-recovery">
        <span className="infra-node-icon">
          <InfrastructureIcon type="recovery" />
        </span>
        <div>
          <small>03 / RESILIENCE</small>
          <strong>Disaster Recovery</strong>
        </div>
      </div>

      <div className="infra-visual-caption">
        <span className="infra-status-dot" />
        INFRASTRUCTURE THAT SUPPORTS YOUR BUSINESS
      </div>
    </div>
  );
}

function ITInfrastructure() {
  return (
    <div className="it-infrastructure-page">
      
{/* HERO */}
<section className="infra-hero">
  <div className="infra-hero-background" />
  <div className="infra-hero-overlay" />
  <div className="infra-hero-grid" />

  <div className="infra-hero-container">
    <div className="infra-hero-copy">
      <span className="infra-eyebrow">
        <span /> IT INFRASTRUCTURE & SECURITY SERVICES
      </span>

      <h1>
        The Technology Foundation
        <span> Behind Your Business.</span>
      </h1>

      <p>
      From servers and networks to cloud environments, SIEM monitoring, and
      disaster recovery, PakNS helps organizations build, secure, monitor, and strengthen the IT
      infrastructure that keeps business operations running efficiently. We deliver reliable technology
      and security solutions to enhance visibility, protect critical systems, and ensure operational
      continuity.
      </p>

      <div className="infra-hero-actions">
        <a href="#infra-services" className="infra-btn-primary">
          Explore Services
          <InfrastructureIcon type="arrow" />
        </a>

        <Link to="/contact" className="infra-btn-secondary">
          Talk to Our Team
        </Link>
      </div>

      <div className="infra-hero-proof">
        <span>INFRASTRUCTURE</span>
        <i />
        <span>SECURITY</span>
        <i />
        <span>CONTINUITY</span>
      </div>
    </div>
  </div>

  <div className="infra-hero-bottom">
    <div className="infra-hero-container">
      <span>PAKNS / IT INFRASTRUCTURE</span>
      <span>RELIABLE TECHNOLOGY. RESILIENT OPERATIONS.</span>
    </div>
  </div>
</section>


      
{/* INTRO */}
<section className="infra-intro">
  <div className="infra-intro-bg-grid" />
  <div className="infra-intro-orbit" />

  <div className="infra-container">

    <div className="infra-intro-layout">

      {/* LEFT: MAIN HEADING */}
      <div className="infra-intro-heading">
        <span className="infra-section-label">
          <i />
          A STRONGER IT FOUNDATION
        </span>

        <div className="infra-intro-meta">
          <span>01 / IT INFRASTRUCTURE</span>
          <span />
          <span>BUILT FOR BUSINESS CONTINUITY</span>
        </div>

        <h2>
        Technology Foundation 
          <span> For Your Business.</span>
        </h2>

        <div className="infra-intro-heading-footer">
          <span />
          <strong>RELIABLE SYSTEMS. CONNECTED OPERATIONS.</strong>
        </div>
      </div>

      {/* RIGHT: INTRODUCTION */}
      <div className="infra-intro-copy">

        <div className="infra-intro-lead">
          <span className="infra-intro-quote">“</span>
          <p>
            Your IT infrastructure should be the foundation
            that keeps your business moving — not another
            challenge to manage.
          </p>
        </div>

        <p>
        Managing IT infrastructure while focusing on daily business priorities can be challenging. PakNS
        combines technical expertise, strategic guidance, and practical implementation to simplify IT
        operations and address your technology needs.
        </p>

        <p>
        From Servers and Networks to Cloud services, Cybersecurity, SIEM monitoring, and Disaster
        Recovery, we help establish secure, reliable, and efficient technology environments that keep
        your business connected, protected, and running smoothly.
        </p>

        <a href="#infra-services" className="infra-text-link">
          Discover what we do
          <InfrastructureIcon type="arrow" />
        </a>

      </div>
    </div>

    {/* INFRASTRUCTURE FOUNDATION STRIP */}
    <div className="infra-intro-foundation">

      <div className="infra-foundation-heading">
        <span>THE FOUNDATION OF YOUR IT ENVIRONMENT</span>
        <strong>Technology that works together.</strong>
      </div>

      <div className="infra-foundation-items">
        <div className="infra-foundation-item">
          <div className="infra-foundation-icon">
            <InfrastructureIcon type="network" />
          </div>
          <div>
            <strong>Connectivity</strong>
            <span>Connected environments</span>
          </div>
        </div>

        <div className="infra-foundation-item">
          <div className="infra-foundation-icon">
            <InfrastructureIcon type="server" />
          </div>
          <div>
            <strong>Infrastructure</strong>
            <span>Reliable IT foundations</span>
          </div>
        </div>

        <div className="infra-foundation-item">
          <div className="infra-foundation-icon">
            <InfrastructureIcon type="shield" />
          </div>
          <div>
            <strong>Security & Monitoring</strong>
            <span>Protected environments</span>
          </div>
        </div>

        <div className="infra-foundation-item">
          <div className="infra-foundation-icon">
            <InfrastructureIcon type="cloud" />
          </div>
          <div>
            <strong>Cloud & Systems</strong>
            <span>Flexible technology</span>
          </div>
        </div>
      </div>

    </div>

  </div>
</section>


      


{/* SERVICES */}
<section className="infra-services" id="infra-services">

  <div className="infra-services-background" />
  <div className="infra-services-overlay" />
  <div className="infra-services-grid-pattern" />

  <div className="infra-container">

    <div className="infra-services-heading">
      <div className="infra-services-heading-main">
        <span className="infra-section-label">
          WHAT WE DELIVER
        </span>

        <h2>
          Core IT Infrastructure
          <span> Security Services.</span>
        </h2>
      </div>

      <p>
        Practical infrastructure services designed to support secure
        operations, dependable systems and the evolving needs of your
        organization.
      </p>
    </div>

    <div className="infra-services-grid">

      {services.map((service, index) => (
        <article
          className={`infra-service-card infra-service-card-${index + 1}`}
          key={service.number}
          style={{
            "--infra-card-image": `url("${service.image}")`
          }}
        >

          {/* IMAGE AREA */}
          <div className="infra-service-image">
            {/* <div className="infra-service-image-overlay" /> */}

            <span className="infra-service-number">
              {service.number}
            </span>

            <span className="infra-service-icon">
              <InfrastructureIcon type={service.icon} />
            </span>

            <span className="infra-service-image-label">
              PAKNS / INFRASTRUCTURE
            </span>
          </div>

          {/* CONTENT AREA */}
          <div className="infra-service-card-content">

            <h3>{service.title}</h3>

            <p className="infra-service-intro">
              {service.intro}
            </p>

            <div className="infra-service-divider">
              <span />
            </div>

            <div className="infra-service-scope-heading">
              <span />
              SERVICE SCOPE
            </div>

            <ul>
              {service.details.map((detail) => (
                <li key={detail}>
                  <span className="infra-check">
                    <InfrastructureIcon type="check" />
                  </span>
                  {detail}
                </li>
              ))}
            </ul>

            <div className="infra-service-card-footer">
              <span>INFRASTRUCTURE SOLUTIONS</span>
              <span className="infra-service-arrow">↗</span>
            </div>

          </div>
        </article>
      ))}

    </div>

    <div className="infra-services-bottom">
      <span className="infra-services-bottom-line" />
      <strong>One Connected Infrastructure.</strong>
      <span>Built to support the way your business operates.</span>
    </div>

  </div>
</section>




      {/* CAPABILITIES */}
      {/* <section className="infra-capabilities">
        <div className="infra-capabilities-pattern" />
        <div className="infra-container">
          <div className="infra-capabilities-heading">
            <span className="infra-section-label">BUILT AROUND YOUR NEEDS</span>
            <h2>
              Infrastructure That
              <span> Moves You Forward.</span>
            </h2>
            <p>
              A dependable IT environment is more than a collection of
              hardware and systems. It is the foundation for continuity,
              productivity and long-term business growth.
            </p>
          </div>

          <div className="infra-capabilities-grid">
            {capabilities.map((item) => (
              <article className="infra-capability" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="infra-capability-line" />
              </article>
            ))}
          </div>
        </div>
      </section> */}

      {/* APPROACH */}
      
{/* OUR APPROACH */}
<section className="infra-approach">

<div className="infra-approach-background" />
<div className="infra-approach-overlay" />
<div className="infra-approach-pattern" />

<div className="infra-container infra-approach-layout">

  {/* LEFT CONTENT */}
  <div className="infra-approach-copy">

    <div className="infra-approach-eyebrow">
      <span />
      OUR APPROACH
      <span className="infra-approach-eyebrow-line" />
    </div>

    <span className="infra-approach-index">
      A CLEAR PATH TO BETTER INFRASTRUCTURE
    </span>

    <h2>
      From Infrastructure
      <span> Challenges to Practical Solutions.</span>
    </h2>

    <p>
      Every organization has different systems, operational demands
      and technology priorities. Our approach starts by understanding
      those requirements and identifying the infrastructure support
      that makes sense for your environment.
    </p>

    <Link to="/contact" className="infra-approach-link">
      Discuss Your Infrastructure Needs
      <InfrastructureIcon type="arrow" />
    </Link>

    <div className="infra-approach-note">
      <span className="infra-approach-note-icon">
        <InfrastructureIcon type="network" />
      </span>
      <div>
        <strong>Built around your environment.</strong>
        <span>Practical support. Clear direction. Connected systems.</span>
      </div>
    </div>

  </div>

  {/* RIGHT PROCESS JOURNEY */}
  <div className="infra-approach-journey">

    <div className="infra-journey-heading">
      <span>HOW WE MOVE FORWARD</span>
      <span>01 — 03</span>
    </div>

    <div className="infra-approach-steps">

      <article className="infra-approach-step">
        <div className="infra-step-marker">
          <span>01</span>
          <div className="infra-step-icon">
            <InfrastructureIcon type="search" />
          </div>
        </div>

        <div className="infra-step-content">
          <span className="infra-step-label">DISCOVER & UNDERSTAND</span>
          <h3>Understand</h3>
          <p>
            Review your existing environment, requirements and
            infrastructure priorities.
          </p>
        </div>

        <span className="infra-step-arrow">↗</span>
      </article>

      <article className="infra-approach-step">
        <div className="infra-step-marker">
          <span>02</span>
          <div className="infra-step-icon">
            <InfrastructureIcon type="settings" />
          </div>
        </div>

        <div className="infra-step-content">
          <span className="infra-step-label">DESIGN & EXECUTE</span>
          <h3>Plan & Implement</h3>
          <p>
            Identify the right approach and support the implementation
            of the required infrastructure.
          </p>
        </div>

        <span className="infra-step-arrow">↗</span>
      </article>

      <article className="infra-approach-step">
        <div className="infra-step-marker">
          <span>03</span>
          <div className="infra-step-icon">
            <InfrastructureIcon type="activity" />
          </div>
        </div>

        <div className="infra-step-content">
          <span className="infra-step-label">MAINTAIN & EVOLVE</span>
          <h3>Support & Improve</h3>
          <p>
            Help maintain and improve your technology environment
            as business needs evolve.
          </p>
        </div>

        <span className="infra-step-arrow">↗</span>
      </article>

    </div>

    <div className="infra-journey-footer">
      <span className="infra-journey-footer-dot" />
      <span>UNDERSTAND</span>
      <i />
      <span>IMPLEMENT</span>
      <i />
      <span>IMPROVE</span>
    </div>

  </div>

</div>
</section>


      {/* WHY PAKNS */}
      {/* <section className="infra-why">
        <div className="infra-container infra-why-layout">
          <div className="infra-why-mark">
            <span>PAKNS</span>
            <strong>Technology that supports your next move.</strong>
            <div className="infra-why-mark-lines">
              <i />
              <i />
              <i />
            </div>
          </div>

          <div className="infra-why-copy">
            <span className="infra-section-label">WHY WORK WITH PAKNS</span>
            <h2>
              Expertise You Can Rely On.
              <span> Solutions Built Around You.</span>
            </h2>
            <p>
              At Pakistan Network Solutions, we believe technology services
              should deliver real value to the organizations they support.
              Our team focuses on professional execution, practical solutions
              and a commitment to quality, cost-effectiveness and timely
              delivery.
            </p>
            <div className="infra-why-points">
              <span><InfrastructureIcon type="check" /> Experienced professionals</span>
              <span><InfrastructureIcon type="check" /> Business-focused solutions</span>
              <span><InfrastructureIcon type="check" /> Quality and timely delivery</span>
            </div>
            <Link to="/contact" className="infra-why-button">
              Work With PAKNS
              <InfrastructureIcon type="arrow" />
            </Link>
          </div>
        </div>
      </section> */}

      <HomeCTA
        eyebrow="BUILD A STRONGER IT FOUNDATION"
        title="Let's Make Your Infrastructure Work Smarter."
        description="Whether you're planning a cloud migration, strengthening network security, implementing servers or preparing for business disruptions, let's discuss the right infrastructure approach for your organization."
        primaryText="Discuss Your Infrastructure Needs"
        primaryHref="/contact"
        secondaryText="Explore Other Services"
        secondaryHref="/services"
      />
    </div>
  );
}

export default ITInfrastructure;
