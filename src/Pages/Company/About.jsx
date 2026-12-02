import React from "react";
import HomeCTA from "../../components/Home/CTA";

/* Reusable section heading */
const SectionHeading = ({ eyebrow, title, description, light = false }) => (
  <div className={`about-section-heading ${light ? "heading-light" : ""}`}>
    <span className="about-eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>
);

/* Hero visual */
const AboutHeroVisual = () => (
  <div className="about-hero-visual">
    <div className="about-visual-glow" />
    <div className="about-visual-grid" />

    <div className="about-orbit orbit-one" />
    <div className="about-orbit orbit-two" />
    <div className="about-orbit orbit-three" />

    <div className="about-visual-core">
      <div className="core-inner">
        <svg viewBox="0 0 100 100" fill="none">
          <path
            d="M50 9L84 28.5V69.5L50 90L16 69.5V28.5L50 9Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M50 9V50M16 28.5L50 50L84 28.5M50 50V90M16 69.5L50 50L84 69.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="50" cy="50" r="9" fill="currentColor" />
          <circle cx="50" cy="9" r="3" fill="#8DBBFF" />
          <circle cx="16" cy="28.5" r="3" fill="#8DBBFF" />
          <circle cx="84" cy="28.5" r="3" fill="#8DBBFF" />
          <circle cx="16" cy="69.5" r="3" fill="#8DBBFF" />
          <circle cx="84" cy="69.5" r="3" fill="#8DBBFF" />
          <circle cx="50" cy="90" r="3" fill="#8DBBFF" />
        </svg>
      </div>
      <span>PAKNS</span>
      <small>CONNECTED BY PURPOSE</small>
    </div>

    <div className="about-floating-card floating-advisory">
      <span className="floating-icon">01</span>
      <div>
        <strong>Strategic Advisory</strong>
        <small>Technology with direction</small>
      </div>
    </div>

    <div className="about-floating-card floating-security">
      <span className="floating-icon">02</span>
      <div>
        <strong>Secure Infrastructure</strong>
        <small>Built for resilience</small>
      </div>
    </div>

    <div className="about-floating-card floating-training">
      <span className="floating-icon">03</span>
      <div>
        <strong>Professional Growth</strong>
        <small>Knowledge that empowers</small>
      </div>
    </div>

    <div className="about-visual-caption">
      <span className="caption-line" />
      TECHNOLOGY. GOVERNANCE. GROWTH.
    </div>
  </div>
);

/* Main About Page */
const About = () => {
  return (
    <main className="pakns-about">

      {/* =====================================
          HERO
      ====================================== */}

      
<section className="about-hero">
  <div className="about-hero-bg" />

  <div className="about-hero-container">
    <div className="about-hero-content">

      <span className="about-hero-eyebrow">
        <span className="about-eyebrow-line" />
        ABOUT PAKNS
      </span>

      <h1>
        Innovating Today.
        <span> Empowering Tomorrow.</span>
      </h1>

      <p>
        We bring technology, strategic thinking and professional
        expertise together to help organizations build stronger,
        smarter and more resilient businesses.
      </p>

      <div className="about-hero-actions">
        <a href="#our-story" className="about-hero-primary">
          Discover Our Story <span>→</span>
        </a>

        <a href="/contact" className="about-hero-secondary">
          Let's Talk <span>↗</span>
        </a>
      </div>

    </div>

    <div className="about-hero-bottom">
      <span>STRATEGY</span>
      <span>INNOVATION</span>
      <span>EXCELLENCE</span>
    </div>
  </div>
</section>



      {/* =====================================
          OUR STORY
      ====================================== */}

      
<section className="about-story" id="our-story">
  <div className="about-story-container">

    {/* LEFT IMAGE */}
    <div className="about-story-image">
      <img
        src="/images/our-story.jpg"
        alt="Business professionals collaborating in a modern technology workspace"
      />

      <div className="story-image-overlay" />

      <div className="story-image-label">
        <span className="story-label-dot" />
        WHO WE ARE
      </div>

      <div className="story-image-caption">
        <span>PAKNS</span>
        <p>Technology with purpose. Progress with direction.</p>
      </div>

      <div className="story-image-number">01</div>
    </div>

    {/* RIGHT CONTENT */}
    <div className="about-story-content">

      <span className="about-story-eyebrow">
        <span />
        OUR STORY
      </span>

      <h2>
        More Than Technology.
        <span> A Partner in Progress.</span>
      </h2>

      <p className="about-story-lead">
        Every organization has ambitions. Our role is to help
        turn those ambitions into practical, sustainable results
        through the right technology and expertise.
      </p>

      <p className="about-story-description">
        PAKNS brings together technology solutions, strategic
        advisory and professional development to help businesses
        navigate an increasingly connected world. We believe
        technology should do more than solve immediate challenges.
        It should strengthen operations, support informed decisions
        and create opportunities for long-term growth.
      </p>

      <div className="about-story-pillars">

        <div className="story-pillar">
          <span className="story-pillar-number">01</span>
          <div>
            <h3>Think Strategically</h3>
            <p>Align technology with business objectives.</p>
          </div>
        </div>

        <div className="story-pillar">
          <span className="story-pillar-number">02</span>
          <div>
            <h3>Build with Confidence</h3>
            <p>Deliver practical, secure and scalable solutions.</p>
          </div>
        </div>

        <div className="story-pillar">
          <span className="story-pillar-number">03</span>
          <div>
            <h3>Grow Through Knowledge</h3>
            <p>Empower people through professional development.</p>
          </div>
        </div>

      </div>

      <a href="/contact" className="about-story-link">
        Let's Build Something Meaningful
        <span>↗</span>
      </a>

    </div>
  </div>
</section>



      {/* =====================================
          MISSION & VISION
      ====================================== */}

      
<section className="about-purpose">
  <div className="about-purpose-container">

    {/* SECTION INTRO */}
    <div className="purpose-intro">
      <span className="purpose-eyebrow">
        <span />
        WHAT DRIVES US
      </span>

      <h2>
        Our Purpose.
        <span> Our Direction.</span>
      </h2>

      <p>
        Technology is constantly evolving. Our purpose is to help
        organizations move forward with clarity, confidence and
        the right expertise.
      </p>

      <div className="purpose-index">
        <span>PAKNS</span>
        <span className="purpose-index-line" />
        <span>OUR FOUNDATION</span>
      </div>
    </div>

    {/* MISSION AND VISION */}
    <div className="purpose-panels">

      {/* MISSION */}
      <article className="purpose-panel purpose-mission">

        <div className="purpose-panel-top">
          <span className="purpose-number">01</span>

          <span className="purpose-tag">
            OUR MISSION
          </span>
        </div>

        <div className="purpose-icon">
          <svg viewBox="0 0 64 64" fill="none">
            <path
              d="M32 7L38 24L56 30L38 36L32 54L26 36L8 30L26 24L32 7Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="30" r="6"
              stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>

        <h3>
          Empowering Progress Through Technology.
        </h3>

        <p>
          Our mission is to deliver meaningful technology
          solutions, strategic guidance and professional
          development that help organizations operate
          effectively, strengthen resilience and achieve
          their business objectives.
        </p>

        <div className="purpose-panel-footer">
          <span>01 / MISSION</span>
          <span className="purpose-footer-line" />
          <span>MAKE AN IMPACT</span>
        </div>

        <span className="purpose-watermark">M</span>
      </article>

      {/* VISION */}
      <article className="purpose-panel purpose-vision">

        <div className="purpose-panel-top">
          <span className="purpose-number">02</span>

          <span className="purpose-tag">
            OUR VISION
          </span>
        </div>

        <div className="purpose-icon">
          <svg viewBox="0 0 64 64" fill="none">
            <path
              d="M5 32C12 20 21 14 32 14C43 14 52 20 59 32C52 44 43 50 32 50C21 50 12 44 5 32Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="32" r="9"
              stroke="currentColor" strokeWidth="2" />
            <circle cx="32" cy="32" r="3"
              fill="currentColor" />
          </svg>
        </div>

        <h3>
          A Future Where Businesses Thrive.
        </h3>

        <p>
          Our vision is to become a trusted partner in
          technological advancement, helping businesses
          embrace innovation, build sustainable capabilities
          and confidently navigate the opportunities
          of a digital future.
        </p>

        <div className="purpose-panel-footer">
          <span>02 / VISION</span>
          <span className="purpose-footer-line" />
          <span>SHAPE THE FUTURE</span>
        </div>

        <span className="purpose-watermark">V</span>
      </article>

    </div>
  </div>
</section>



      {/* =====================================
          WHO WE ARE
      ====================================== */}

      <section className="about-company">
        <div className="about-company-container">

          <div className="about-company-heading">
            <SectionHeading
              eyebrow="WHO WE ARE"
              title={<>One Partner. A More <span>Connected Approach.</span></>}
              description="PAKNS combines complementary areas of expertise to help businesses address technology challenges from multiple perspectives."
            />
          </div>

          <div className="about-company-layout">

            <div className="company-intro">
              <span className="company-intro-label">
                BEYOND TECHNOLOGY
              </span>

              <h3>
                We connect the
                <span> bigger picture.</span>
              </h3>

              <p>
                A successful technology environment requires
                more than hardware, software or isolated
                implementations. It requires people, processes,
                security and strategy to work together.
              </p>

              <p>
                That is why our services span advisory,
                enterprise systems, infrastructure, governance,
                security, continuity and professional training.
              </p>

              <a href="/contact" className="company-link">
                Let's Discuss Your Requirements
                <span>↗</span>
              </a>
            </div>


            <div className="company-pillars">

              <article className="company-pillar">
                <div className="pillar-index">01</div>
                <div className="pillar-content">
                  <span>THINK STRATEGICALLY</span>
                  <h4>Advisory & Governance</h4>
                  <p>
                    Helping organizations make informed
                    technology decisions through IT advisory,
                    vCISO and governance-focused services.
                  </p>
                </div>
                <span className="pillar-arrow">↗</span>
              </article>

              <article className="company-pillar">
                <div className="pillar-index">02</div>
                <div className="pillar-content">
                  <span>BUILD WITH PURPOSE</span>
                  <h4>Technology & Implementation</h4>
                  <p>
                    Connecting infrastructure, networks,
                    cloud, cybersecurity and enterprise
                    management systems.
                  </p>
                </div>
                <span className="pillar-arrow">↗</span>
              </article>

              <article className="company-pillar">
                <div className="pillar-index">03</div>
                <div className="pillar-content">
                  <span>PREPARE FOR WHAT'S NEXT</span>
                  <h4>Continuity & Development</h4>
                  <p>
                    Supporting organizational resilience,
                    BCMS and audit requirements, alongside
                    professional and corporate training.
                  </p>
                </div>
                <span className="pillar-arrow">↗</span>
              </article>

            </div>
          </div>

          <div className="about-company-bottom">
            <span>OUR APPROACH</span>
            <strong>Advisory.</strong>
            <i />
            <strong>Implementation.</strong>
            <i />
            <strong>Empowerment.</strong>
          </div>

        </div>
      </section>


      {/* =====================================
          CTA — REUSING HOMEPAGE DESIGN
      ====================================== */}

      <HomeCTA
        eyebrow="LET'S MOVE FORWARD"
        title="Choose the Right Technology Partner."
        description="Whether you're strengthening your IT environment, improving business resilience or exploring new opportunities, let's discuss how PAKNS can help."
        primaryText="Start a Conversation"
        primaryHref="/contact"
        secondaryText="Explore Our Solutions"
        secondaryHref="/services"
      />

    </main>
  );
};

export default About;
