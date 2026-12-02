
import React from "react";
import HomeCTA from "../../components/Home/CTA";

const reasons = [
  {
    number: "01",
    title: "Business-First Thinking",
    label: "STRATEGY BEFORE TECHNOLOGY",
    description:
      "Technology should support the direction of your business. We focus on understanding organizational objectives and connecting technology decisions with practical business priorities.",
    icon: "strategy",
  },
  {
    number: "02",
    title: "Connected Areas of Expertise",
    label: "A BROADER PERSPECTIVE",
    description:
      "From advisory and governance to infrastructure, enterprise systems, security and professional training, PAKNS brings complementary areas of expertise together.",
    icon: "connected",
  },
  {
    number: "03",
    title: "Practical, Purposeful Solutions",
    label: "FOCUSED ON WHAT MATTERS",
    description:
      "We believe technology should address real organizational needs, strengthen operations and create a foundation for sustainable progress.",
    icon: "solutions",
  },
  {
    number: "04",
    title: "Security & Resilience in Focus",
    label: "PREPARED FOR CHANGE",
    description:
      "Security, governance and business continuity are important parts of a stronger technology environment. We help organizations consider these areas as part of their wider plans.",
    icon: "security",
  },
  {
    number: "05",
    title: "Knowledge That Empowers",
    label: "PEOPLE MATTER",
    description:
      "Technology is only part of the picture. Professional and corporate training helps people develop knowledge and capabilities that support organizational goals.",
    icon: "learning",
  },
  {
    number: "06",
    title: "A Connected Business Perspective",
    label: "SEEING THE BIGGER PICTURE",
    description:
      "We look beyond isolated technology requirements to consider how people, processes, systems and strategy work together across an organization.",
    icon: "perspective",
  },
];

const ReasonIcon = ({ type }) => {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
  };

  const paths = {
    strategy: (
      <>
        <circle cx="24" cy="24" r="16" />
        <circle cx="24" cy="24" r="9" />
        <circle cx="24" cy="24" r="2.5" />
        <path d="M24 3v7M24 38v7M3 24h7M38 24h7" />
      </>
    ),
    connected: (
      <>
        <rect x="18" y="18" width="12" height="12" rx="2" />
        <circle cx="10" cy="10" r="5" />
        <circle cx="38" cy="10" r="5" />
        <circle cx="10" cy="38" r="5" />
        <circle cx="38" cy="38" r="5" />
        <path d="m14 14 5 5m10 0 5-5M14 34l5-5m10 0 5 5" />
      </>
    ),
    solutions: (
      <>
        <path d="M24 5 40 14v20l-16 9L8 34V14L24 5Z" />
        <path d="m16 24 5 5 11-12" />
      </>
    ),
    security: (
      <>
        <path d="M24 5 39 11v11c0 10-6 16-15 21C15 38 9 32 9 22V11l15-6Z" />
        <path d="m17 24 5 5 10-11" />
      </>
    ),
    learning: (
      <>
        <path d="M5 17 24 7l19 10-19 10L5 17Z" />
        <path d="M13 22v11c7 6 15 6 22 0V22M43 18v13" />
      </>
    ),
    perspective: (
      <>
        <path d="M5 24s7-13 19-13 19 13 19 13-7 13-19 13S5 24 5 24Z" />
        <circle cx="24" cy="24" r="6" />
        <circle cx="24" cy="24" r="2" />
      </>
    ),
  };

  return (
    <svg {...common} stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round">
      {paths[type]}
    </svg>
  );
};

const WhyPakNS = () => {
  return (
    <main className="why-pakns">

      {/* HERO */}
      <section className="why-hero">
        <div className="why-hero-bg" />

        <div className="why-container why-hero-container">
          <div className="why-hero-content">
            <span className="why-eyebrow">
              <i />
              THE PAKNS DIFFERENCE
            </span>

            <h1>
              Why Choose
              <span> PAKNS?</span>
              Technology Decisions.
              <span className="why-hero-last">Business Confidence.</span>
            </h1>

            <p>
              The right technology partner brings more than technical
              knowledge. It brings perspective, direction and an
              understanding of what your organization is working to achieve.
            </p>

            <div className="why-hero-actions">
              <a href="#why-reasons" className="why-btn-primary">
                Discover the Difference <span>↓</span>
              </a>
              <a href="/contact" className="why-btn-secondary">
                Talk to Our Team <span>↗</span>
              </a>
            </div>

            <div className="why-hero-meta">
              <span>STRATEGIC THINKING</span>
              <i />
              <span>CONNECTED EXPERTISE</span>
              <i />
              <span>MEANINGFUL PROGRESS</span>
            </div>
          </div>
        </div>

        <div className="why-hero-side-note">
          <span>01</span>
          <i />
          WHY PAKNS
        </div>
      </section>


      {/* INTRODUCTION */}
      <section className="why-intro">
        <div className="why-container why-intro-grid">

          <div className="why-intro-visual">
            <img
              src="/images/why-pakns-partner.jpg"
              alt="Professionals discussing technology and business strategy"
            />

            <div className="why-intro-image-shade" />

            <div className="why-image-caption">
              <span>THE RIGHT PERSPECTIVE</span>
              <h3>Technology should move your business forward.</h3>
            </div>

            <div className="why-image-index">PAKNS / 01</div>
          </div>

          <div className="why-intro-content">
            <span className="why-section-eyebrow">
              <i /> MORE THAN A SERVICE PROVIDER
            </span>

            <h2>
              The Value Is in
              <span> How Everything Connects.</span>
            </h2>

            <p className="why-intro-lead">
              Choosing a technology partner is about finding the right
              combination of understanding, expertise and direction.
            </p>

            <p>
              Organizations rarely face technology challenges in
              isolation. Infrastructure, cybersecurity, governance,
              enterprise systems, business continuity and people all
              influence how an organization operates.
            </p>

            <p>
              PAKNS brings these complementary areas into one broader
              perspective. Our approach is built around understanding
              organizational needs and helping businesses move forward
              with greater clarity.
            </p>

            <a href="/services" className="why-text-link">
              Explore Our Services <span>↗</span>
            </a>
          </div>

        </div>
      </section>


      {/* SIX REASONS */}
      <section className="why-reasons" id="why-reasons">
        <div className="why-container">

          <div className="why-reasons-heading">
            <div>
              <span className="why-section-eyebrow">
                <i /> WHY ORGANIZATIONS CHOOSE PAKNS
              </span>

              <h2>
                A Better Way to
                <span> Move Forward.</span>
              </h2>
            </div>

            <p>
              A thoughtful approach to technology combines business
              understanding, complementary expertise and a commitment
              to meaningful organizational progress.
            </p>
          </div>

          <div className="why-reasons-grid">
            {reasons.map((reason) => (
              <article className="why-reason-card" key={reason.number}>
                <div className="why-reason-top">
                  <span className="why-reason-number">{reason.number}</span>
                  <div className="why-reason-icon">
                    <ReasonIcon type={reason.icon} />
                  </div>
                </div>

                <span className="why-reason-label">{reason.label}</span>

                <h3>{reason.title}</h3>
                <p>{reason.description}</p>

                <div className="why-reason-footer">
                  <span>PAKNS</span>
                  <i />
                  <span>{reason.number} / 06</span>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>


      {/* CONNECTED APPROACH */}
      <section className="why-connected">
        <div className="why-container">

          <div className="why-connected-heading">
            <span className="why-section-eyebrow why-eyebrow-light">
              <i /> ONE CONNECTED APPROACH
            </span>

            <h2>
              Different Capabilities.
              <span> A Shared Direction.</span>
            </h2>

            <p>
              Our areas of expertise complement one another, helping
              organizations consider technology, operations and people
              as connected parts of the bigger picture.
            </p>
          </div>

          <div className="why-connected-grid">

            <article className="why-connected-card">
              <div className="why-connected-number">01</div>
              <div className="why-connected-icon">
                <svg viewBox="0 0 48 48" fill="none">
                  <path d="M7 38h34M11 32l9-10 7 5 11-15" />
                  <path d="M30 12h8v8" />
                  <circle cx="11" cy="32" r="2" />
                  <circle cx="20" cy="22" r="2" />
                  <circle cx="27" cy="27" r="2" />
                </svg>
              </div>
              <span>01 / DIRECTION</span>
              <h3>Advisory & Governance</h3>
              <p>
                Supporting informed decisions through IT advisory,
                vCISO and governance-focused services.
              </p>
              <a href="/services/consultancy">Explore Advisory <b>↗</b></a>
            </article>

            <article className="why-connected-card connected-featured">
              <div className="why-connected-number">02</div>
              <div className="why-connected-icon">
                <svg viewBox="0 0 48 48" fill="none">
                  <rect x="7" y="9" width="34" height="25" rx="3" />
                  <path d="M17 41h14M24 34v7M15 17h18M15 23h11" />
                  <circle cx="34" cy="27" r="2" />
                </svg>
              </div>
              <span>02 / ENABLEMENT</span>
              <h3>Technology & Infrastructure</h3>
              <p>
                Connecting infrastructure, networks, cloud,
                cybersecurity and enterprise management systems.
              </p>
              <a href="/services">Explore Technology <b>↗</b></a>
            </article>

            <article className="why-connected-card">
              <div className="why-connected-number">03</div>
              <div className="why-connected-icon">
                <svg viewBox="0 0 48 48" fill="none">
                  <path d="M24 5 39 11v11c0 10-6 16-15 21C15 38 9 32 9 22V11l15-6Z" />
                  <path d="m17 24 5 5 10-11" />
                </svg>
              </div>
              <span>03 / PREPAREDNESS</span>
              <h3>Continuity & Development</h3>
              <p>
                Supporting organizational resilience, BCMS and audit
                requirements, alongside professional and corporate training.
              </p>
              <a href="/services">Explore Our Services <b>↗</b></a>
            </article>

          </div>

          <div className="why-connected-bottom">
            <span>OUR PERSPECTIVE</span>
            <strong>Strategy.</strong>
            <i />
            <strong>Technology.</strong>
            <i />
            <strong>People.</strong>
            <i />
            <strong>Resilience.</strong>
          </div>

        </div>
      </section>


      {/* HOW WE WORK */}
      <section className="why-process">
        <div className="why-container">

          <div className="why-process-heading">
            <span className="why-section-eyebrow">
              <i /> A THOUGHTFUL WAY OF WORKING
            </span>

            <h2>
              From Understanding
              <span> to Meaningful Progress.</span>
            </h2>

            <p>
              Every organization has different priorities. Our approach
              starts with understanding those needs and considering
              the right direction.
            </p>
          </div>

          <div className="why-process-track">

            <article className="why-process-step">
              <span className="why-step-number">01</span>
              <div className="why-step-marker">
                <span />
              </div>
              <span className="why-step-label">LISTEN & UNDERSTAND</span>
              <h3>Understand Your Needs</h3>
              <p>
                Start with your organization, its objectives,
                challenges and priorities.
              </p>
            </article>

            <article className="why-process-step">
              <span className="why-step-number">02</span>
              <div className="why-step-marker">
                <span />
              </div>
              <span className="why-step-label">THINK & ALIGN</span>
              <h3>Shape the Approach</h3>
              <p>
                Consider the relevant capabilities and identify
                an approach aligned with your requirements.
              </p>
            </article>

            <article className="why-process-step">
              <span className="why-step-number">03</span>
              <div className="why-step-marker">
                <span />
              </div>
              <span className="why-step-label">SUPPORT & ENABLE</span>
              <h3>Move into Action</h3>
              <p>
                Focus on practical next steps across the relevant
                areas of technology and expertise.
              </p>
            </article>

            <article className="why-process-step">
              <span className="why-step-number">04</span>
              <div className="why-step-marker">
                <span />
              </div>
              <span className="why-step-label">LEARN & IMPROVE</span>
              <h3>Build for What’s Next</h3>
              <p>
                Keep organizational needs, knowledge and changing
                priorities in view as the business evolves.
              </p>
            </article>

          </div>
        </div>
      </section>


      {/* FINAL STATEMENT */}
      <section className="why-final">
        <div className="why-final-bg" />
        <div className="why-container why-final-container">
          <span>THE PAKNS PERSPECTIVE</span>
          <h2>
            Technology Is the Tool.
            <strong> Progress Is the Purpose.</strong>
          </h2>
          <p>
            Bring your challenges, ambitions and questions.
            Let's explore the right way forward for your organization.
          </p>
          <a href="/contact">
            Start a Conversation <span>↗</span>
          </a>
        </div>
      </section>


      {/* SHARED CTA */}
      <HomeCTA
        eyebrow="LET'S MOVE FORWARD"
        title="Looking for a Partner Who Sees the Bigger Picture?"
        description="Whether your priority is technology strategy, infrastructure, security, business continuity or professional development, let's discuss how PAKNS can support your organization's direction."
        primaryText="Start a Conversation"
        primaryHref="/contact"
        secondaryText="Explore Our Services"
        secondaryHref="/services"
      />

    </main>
  );
};

export default WhyPakNS;
