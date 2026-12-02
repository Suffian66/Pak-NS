import React from "react";
import HomeCTA from "../../components/Home/CTA";

const leadershipPillars = [
  {
    number: "01",
    title: "Think Strategically",
    description:
      "We look beyond immediate challenges to understand the bigger picture. Every recommendation should support a clear business objective and contribute to a stronger long-term direction.",
    icon: "strategy",
  },
  {
    number: "02",
    title: "Lead with Clarity",
    description:
      "Good leadership brings clarity to complexity. We believe in informed decisions, clear priorities, and a practical understanding of the opportunities and challenges ahead.",
    icon: "compass",
  },
  {
    number: "03",
    title: "Progress with Purpose",
    description:
      "Technology and transformation should create meaningful value. Our approach focuses on purposeful progress, responsible decisions, and outcomes that organizations can build upon.",
    icon: "growth",
  },
];

const leadershipPrinciples = [
  {
    number: "01",
    title: "Business Before Technology",
    description:
      "Technology should support the organization, not become a destination in itself. We begin by understanding business needs, priorities, and desired outcomes.",
  },
  {
    number: "02",
    title: "Clarity Over Complexity",
    description:
      "Complex challenges require thoughtful direction. We value clear thinking, practical perspectives, and solutions that make sense in the real world.",
  },
  {
    number: "03",
    title: "People at the Centre",
    description:
      "Successful transformation depends on people. We believe technology, processes, and professional development should work together to empower them.",
  },
  {
    number: "04",
    title: "Resilience for the Future",
    description:
      "Organizations need to be prepared for change. We encourage forward-thinking decisions that consider security, continuity, adaptability, and sustainable progress.",
  },
];

const approachAreas = [
  {
    number: "01",
    title: "Strategic Direction",
    description:
      "Understanding organizational priorities, identifying opportunities, and establishing a clear direction for what comes next.",
    tag: "SEE THE BIGGER PICTURE",
  },
  {
    number: "02",
    title: "Technology Alignment",
    description:
      "Bringing technology, infrastructure, security, and business requirements together through a connected perspective.",
    tag: "MAKE TECHNOLOGY MATTER",
  },
  {
    number: "03",
    title: "Organizational Readiness",
    description:
      "Encouraging stronger capabilities, informed people, and resilient practices that support organizations as they evolve.",
    tag: "BUILD FOR WHAT'S NEXT",
  },
];

function LeadershipIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...common}>
      {type === "strategy" && (
        <>
          <circle cx="24" cy="24" r="17" />
          <circle cx="24" cy="24" r="10" />
          <circle cx="24" cy="24" r="3" />
          <path d="M24 7V3M41 24h4M24 41v4M7 24H3" />
          <path d="m24 24 12-12" />
        </>
      )}

      {type === "compass" && (
        <>
          <circle cx="24" cy="24" r="18" />
          <path d="m31 17-4 10-10 4 4-10 10-4Z" />
          <path d="M24 6v4M42 24h-4M24 42v-4M6 24h4" />
        </>
      )}

      {type === "growth" && (
        <>
          <path d="M7 39h34" />
          <path d="M12 34V25h7v9M22 34V17h7v17M32 34V9h7v25" />
          <path d="m12 18 9-7 8 2 10-8" />
          <path d="M32 5h7v7" />
        </>
      )}
    </svg>
  );
}

export default function Leadership() {
  return (
    <main className="leadership-page">

      {/* HERO */}
      <section className="leadership-hero">
        <div className="leadership-hero-bg" />

        <div className="leadership-container leadership-hero-inner">
          <div className="leadership-hero-content">
            <span className="leadership-eyebrow leadership-eyebrow-light">
              OUR LEADERSHIP PHILOSOPHY
            </span>

            <h1>
              Leadership
              <br />
              Beyond <span>Technology.</span>
            </h1>

            <p>
              Meaningful progress starts with the right perspective.
              We believe in bringing strategy, technology, and people
              together to help organizations move forward with clarity
              and confidence.
            </p>

            <a href="#leadership-philosophy" className="leadership-primary-link">
              Discover Our Philosophy
              <span>↗</span>
            </a>
          </div>

          <div className="leadership-hero-bottom">
            <span>01 — OUR PERSPECTIVE</span>
            <span>THINK CLEARLY. LEAD PURPOSEFULLY.</span>
          </div>
        </div>

        <div className="leadership-hero-accent" />
      </section>


      {/* PHILOSOPHY */}
      <section
        className="leadership-philosophy"
        id="leadership-philosophy"
      >
        <div className="leadership-container leadership-philosophy-grid">

          <div className="leadership-philosophy-visual">
            <div className="leadership-philosophy-image" />

            <div className="leadership-image-caption">
              <span className="leadership-caption-line" />
              <span>A CLEARER WAY FORWARD</span>
            </div>

            <div className="leadership-philosophy-stamp">
              <span>LEAD</span>
              <strong>WITH</strong>
              <span>PURPOSE</span>
            </div>
          </div>

          <div className="leadership-philosophy-content">
            <span className="leadership-eyebrow">
              THE WAY WE THINK
            </span>

            <h2>
              Leadership is not about having all the answers.
              <span> It's about asking the right questions.</span>
            </h2>

            <p>
              Today's organizations operate in an environment where
              technology, security, business priorities, and people
              are increasingly interconnected.
            </p>

            <p>
              We believe effective leadership begins with understanding
              these connections. It requires looking beyond individual
              systems or immediate challenges to see how every decision
              influences the wider organization.
            </p>

            <p>
              At PAKNS, our philosophy is built around thoughtful
              direction, informed decision-making, and a practical
              approach to progress.
            </p>

            <div className="leadership-philosophy-signature">
              <span className="leadership-signature-mark">P.</span>
              <div>
                <strong>A bigger-picture perspective</strong>
                <span>One connected approach to progress</span>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* LEADERSHIP MINDSET */}
      <section className="leadership-mindset">
        <div className="leadership-container">

          <div className="leadership-section-heading">
            <div>
              <span className="leadership-eyebrow">
                OUR LEADERSHIP MINDSET
              </span>
              <h2>
                How we think.
                <br />
                <span>How we lead.</span>
              </h2>
            </div>

            <p>
              A meaningful approach to leadership requires more than
              ambition. It requires perspective, direction, and the
              discipline to turn good thinking into purposeful action.
            </p>
          </div>

          <div className="leadership-pillar-grid">
            {leadershipPillars.map((pillar) => (
              <article className="leadership-pillar-card" key={pillar.number}>
                <div className="leadership-pillar-top">
                  <span className="leadership-pillar-number">
                    {pillar.number}
                  </span>

                  <div className="leadership-pillar-icon">
                    <LeadershipIcon type={pillar.icon} />
                  </div>
                </div>

                <h3>{pillar.title}</h3>

                <p>{pillar.description}</p>

                <div className="leadership-pillar-line" />
              </article>
            ))}
          </div>

        </div>
      </section>


      {/* PRINCIPLES */}
      <section className="leadership-principles">
        <div className="leadership-container">

          <div className="leadership-principles-heading">
            <span className="leadership-eyebrow">
              WHAT GUIDES OUR DECISIONS
            </span>

            <h2>
              Principles that
              <br />
              <span>shape our perspective.</span>
            </h2>

            <p>
              The strongest organizations are guided by principles
              that remain relevant even as technologies, priorities,
              and business environments change.
            </p>
          </div>

          <div className="leadership-principles-list">
            {leadershipPrinciples.map((principle) => (
              <div className="leadership-principle-row" key={principle.number}>
                <span className="leadership-principle-number">
                  {principle.number}
                </span>

                <h3>{principle.title}</h3>

                <p>{principle.description}</p>

                <span className="leadership-principle-arrow">↗</span>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* CONNECTED APPROACH */}
      <section className="leadership-connected">
        <div className="leadership-connected-background" />

        <div className="leadership-container leadership-connected-inner">

          <div className="leadership-connected-heading">
            <span className="leadership-eyebrow leadership-eyebrow-light">
              A CONNECTED APPROACH
            </span>

            <h2>
              Leading across
              <br />
              <span>the bigger picture.</span>
            </h2>

            <p>
              Business challenges rarely exist in isolation. Our
              perspective connects the areas that influence an
              organization's ability to perform, adapt, and grow.
            </p>
          </div>

          <div className="leadership-approach-grid">
            {approachAreas.map((area) => (
              <article className="leadership-approach-card" key={area.number}>
                <span className="leadership-approach-number">
                  {area.number}
                </span>

                <div className="leadership-approach-content">
                  <span className="leadership-approach-tag">
                    {area.tag}
                  </span>

                  <h3>{area.title}</h3>

                  <p>{area.description}</p>
                </div>

                <span className="leadership-approach-decoration">
                  +
                </span>
              </article>
            ))}
          </div>

          <div className="leadership-connected-footer">
            <span />
            <p>
              STRATEGY <b>+</b> TECHNOLOGY <b>+</b> PEOPLE
            </p>
            <span />
          </div>

        </div>
      </section>


      {/* LOOKING AHEAD */}
      <section className="leadership-future">
        <div className="leadership-future-image" />

        <div className="leadership-container leadership-future-inner">
          <span className="leadership-eyebrow leadership-eyebrow-light">
            THE FUTURE IS A LEADERSHIP DECISION
          </span>

          <h2>
            Don't just prepare
            <br />
            for what's next.
            <br />
            <span>Shape it.</span>
          </h2>

          <p>
            Progress belongs to organizations willing to think ahead,
            make informed decisions, and evolve with purpose.
          </p>

          <a href="/contact" className="leadership-future-link">
            Let's Move Forward
            <span>↗</span>
          </a>
        </div>
      </section>


      {/* SHARED CTA */}
      <HomeCTA
        eyebrow="MOVING FORWARD TOGETHER"
        title="Let's Build What's Next."
        description="Every meaningful transformation begins with the right perspective. Connect with PAKNS to explore how strategy, technology, and organizational readiness can support your ambitions."
        primaryText="Contact Our Team"
        primaryHref="/contact"
        secondaryText="Explore Our Services"
        secondaryHref="/services"
      />

    </main>
  );
}