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
              Empowering Businesses Through
              <span> Technology, Cybersecurity & Resilience.</span>
            </h1>

            <p>
              Strategic consulting, practical implementation and professional
              development that help organizations protect what matters,
              strengthen operations and build lasting resilience.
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
            <span>CYBERSECURITY</span>
            <span>GOVERNANCE & RISK</span>
            <span>BUSINESS RESILIENCE</span>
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
              Technology With Purpose.
              <span> Resilience by Design.</span>
            </h2>

            <p className="about-story-lead">
              Established in 2019, Pakistan Network Solutions (PakNS) is an
              IT consulting and professional services company helping
              organizations navigate complex technology and security challenges.
            </p>

            <p className="about-story-description">
              Specializing in Cybersecurity, Governance, Risk & Compliance (GRC),
              Business Continuity and IT/OT Cyber Resilience, we combine industry
              knowledge, international standards and practical implementation
              experience to strengthen technology environments, protect critical
              information assets, manage operational risks and maintain continuity.
              Our expertise spans enterprise IT infrastructure, information
              security, industrial cybersecurity and organizational resilience.
              As a PECB Authorized Partner, we also facilitate internationally
              recognized training and certification in cybersecurity, information
              security, business continuity, risk management, artificial intelligence
              and emerging technologies. We support organizations across Pakistan
              and the wider GCC region.
            </p>

            <div className="about-story-pillars">

              <div className="story-pillar">
                <span className="story-pillar-number">01</span>
                <div>
                  <h3>Strategic Consulting</h3>
                  <p>Connect technology, security and business priorities.</p>
                </div>
              </div>

              <div className="story-pillar">
                <span className="story-pillar-number">02</span>
                <div>
                  <h3>Practical Implementation</h3>
                  <p>Turn recognized standards into operational improvements.</p>
                </div>
              </div>

              <div className="story-pillar">
                <span className="story-pillar-number">03</span>
                <div>
                  <h3>Professional Development</h3>
                  <p>Build capability through internationally recognized learning.</p>
                </div>
              </div>

            </div>

            <a href="/contact" className="about-story-link">
              Explore How We Can Support You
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
                Protecting Operations. Enabling Sustainable Growth.
              </h3>

              <p>
                To empower organizations through reliable technology solutions,
                effective cybersecurity practices and integrated resilience
                strategies that protect business operations and support
                sustainable growth.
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
                A Trusted Partner in Technology & Resilience.
              </h3>

              <p>
                To become a trusted consulting and professional services partner
                for organizations seeking excellence in technology, cybersecurity,
                governance and operational resilience.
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
              eyebrow="WHY CHOOSE PAKNS?"
              title={<>Your Trusted Partner in <span>Technology & Resilience.</span></>}
              description="We combine strategic insight, technical expertise and practical implementation to deliver solutions aligned with business objectives, operational requirements and internationally recognized standards."
            />
          </div>

          <div className="about-company-layout">

            <div className="company-intro">
              <span className="company-intro-label">
                THE PAKNS DIFFERENCE
              </span>

              <h3>
                Expertise that
                <span> works together.</span>
              </h3>

              <p>
                Choosing the right consulting partner is essential
                to addressing today's evolving business and technology
                challenges. We bring together strategic thinking,
                technical expertise and implementation experience.
              </p>

              <p>
                Our approach is aligned with organizational objectives,
                operational realities and internationally recognized
                standards—not documentation alone.
              </p>

              <a href="/contact" className="company-link">
                Discuss Your Requirements
                <span>↗</span>
              </a>
            </div>


            <div className="company-pillars">

              <article className="company-pillar">
                <div className="pillar-index">01</div>
                <div className="pillar-content">
                  <span>INDUSTRY EXPERIENCE</span>
                  <h4>Industry Experience & Professional Expertise</h4>
                  <p>Experience across IT infrastructure, cybersecurity, governance, risk management, business continuity and industrial environments.</p>
                </div>
                <span className="pillar-arrow">↗</span>
              </article>

              <article className="company-pillar">
                <div className="pillar-index">02</div>
                <div className="pillar-content">
                  <span>INTERNATIONAL STANDARDS</span>
                  <h4>International Standards & Best Practices</h4>
                  <p>Consulting and implementation aligned with ISO 27001, ISO 22301, ISO 31000 and ISA/IEC 62443.</p>
                </div>
                <span className="pillar-arrow">↗</span>
              </article>

              <article className="company-pillar">
                <div className="pillar-index">03</div>
                <div className="pillar-content">
                  <span>INTEGRATED THINKING</span>
                  <h4>Integrated Consulting Approach</h4>
                  <p>Connecting technology, cybersecurity, governance and business continuity through a coordinated, risk-based approach.</p>
                </div>
                <span className="pillar-arrow">↗</span>
              </article>

              <article className="company-pillar">
                <div className="pillar-index">04</div>
                <div className="pillar-content">
                  <span>BUSINESS-FOCUSED</span>
                  <h4>Practical & Business-Focused Solutions</h4>
                  <p>Focused on practical implementation, operational effectiveness and measurable improvements—not documentation alone.</p>
                </div>
                <span className="pillar-arrow">↗</span>
              </article>

              <article className="company-pillar">
                <div className="pillar-index">05</div>
                <div className="pillar-content">
                  <span>INDUSTRIAL SECURITY</span>
                  <h4>Specialized IT/OT Cyber Resilience</h4>
                  <p>Understanding the distinct security and operational requirements of industrial environments, critical infrastructure and control systems.</p>
                </div>
                <span className="pillar-arrow">↗</span>
              </article>

              <article className="company-pillar">
                <div className="pillar-index">06</div>
                <div className="pillar-content">
                  <span>AUTHORIZED TRAINING</span>
                  <h4>Professional Training & Development</h4>
                  <p>Through our PECB Authorized Partnership, facilitating recognized training and certification to strengthen organizational and individual capabilities.</p>
                </div>
                <span className="pillar-arrow">↗</span>
              </article>

              <article className="company-pillar">
                <div className="pillar-index">07</div>
                <div className="pillar-content">
                  <span>REGIONAL DELIVERY</span>
                  <h4>Regional Collaboration & Delivery</h4>
                  <p>Supporting Pakistan and GCC markets through collaboration with industry professionals, subject matter experts and technology partners.</p>
                </div>
                <span className="pillar-arrow">↗</span>
              </article>

            </div>
          </div>

          <div className="about-company-bottom">
            <span>OUR APPROACH</span>
            <strong>Technology.</strong>
            <i />
            <strong>Cybersecurity.</strong>
            <i />
            <strong>Resilience.</strong>
          </div>

        </div>
      </section>



      {/* =====================================
          LEADERSHIP
      ====================================== */}
      <section className="about-leadership" id="leadership">
        <div className="about-leadership-container">
          <div className="about-leadership-heading">
            <SectionHeading
              eyebrow="LEADERSHIP & EXPERTISE"
              title={<>Experience, Vision <span>& Commitment.</span></>}
              description="Our leadership combines strategic direction, technical understanding and professional experience to help organizations navigate complex business and technology environments."
            />
          </div>

          <div className="leadership-grid">
            <article className="leadership-card leadership-card-featured">
              <div className="leadership-card-top"><span>01 / LEADERSHIP</span><span className="leadership-monogram">AA</span></div>
              <h3>Amjad Ali</h3>
              <span className="leadership-role">Managing Director & Company Owner</span>
              <p>Amjad Ali is the visionary leader and Managing Director of Pakistan Network Solutions (PakNS), providing strategic direction and leadership in driving the company's growth, business development and long-term vision. His leadership focuses on building a forward-looking organization with customer-focused solutions that address evolving business challenges.</p>
            </article>

            <article className="leadership-card">
              <div className="leadership-card-top"><span>02 / TECHNOLOGY & RESILIENCE</span><span className="leadership-monogram">SA</span></div>
              <h3>Salman Amjad</h3>
              <span className="leadership-role">Co-Founder – Director Technology & Cyber Resilience</span>
              <p>Salman Amjad is a technology, resilience and security professional with extensive experience across IT/OT infrastructure, enterprise technology, information security, governance and operational resilience, supporting organizations across Pakistan and the GCC region. He leads strategic initiatives, professional relationships and collaborations that create value for clients, partners and stakeholders.</p>
            </article>

            <article className="leadership-card">
              <div className="leadership-card-top"><span>03 / ENTERPRISE TECHNOLOGY</span><span className="leadership-monogram">SS</span></div>
              <h3>Sohaib Siddiqui</h3>
              <span className="leadership-role">Chief Technology Officer (CTO) & Consulting Partner</span>
              <p>Sohaib Siddiqui provides technology leadership and strategic guidance across enterprise resource planning (ERP) and business technology solutions. With a focus on aligning technology with business objectives, he contributes to enterprise solutions that streamline processes, improve operational efficiency and support organizational growth.</p>
            </article>

            <article className="leadership-card">
              <div className="leadership-card-top"><span>04 / CYBERSECURITY</span><span className="leadership-monogram">UA</span></div>
              <h3>Umer Ahmed</h3>
              <span className="leadership-role">Cybersecurity Advisor</span>
              <p>Umer Ahmed advises Pakistan Network Solutions (PakNS), contributing strategic insights and professional guidance to strengthen its cybersecurity consulting capabilities. Currently associated with a leading organization in Saudi Arabia, he brings valuable industry exposure and an understanding of enterprise cybersecurity requirements, security governance and evolving technology risks.</p>
            </article>
          </div>

          <div className="leadership-footnote">
            <span className="leadership-footnote-line" />
            <p>Strategic leadership. Specialist knowledge. A shared commitment to resilience.</p>
          </div>
        </div>
      </section>

      {/* =====================================
          CTA — REUSING HOMEPAGE DESIGN
      ====================================== */}

      <HomeCTA
        eyebrow="CONTACT PAKNS"
        title="Let's Build a More Secure and Resilient Future Together."
        description="Whether you want to strengthen cybersecurity, implement an ISO management system, improve business continuity, secure industrial environments or develop your team's capabilities, our team welcomes the opportunity to discuss your requirements."
        primaryText="Discuss Your Requirements"
        primaryHref="/contact"
        secondaryText="Explore Our Services"
        secondaryHref="/services"
      />

    </main>
  );
};

export default About;
