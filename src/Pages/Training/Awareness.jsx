
import React from "react";
import HomeCTA from "../../components/Home/CTA";

const awarenessTopics = [
  {
    number: "01",
    category: "DIGITAL SECURITY",
    title: "Cybersecurity Awareness",
    description:
      "Help people recognize common cyber threats and understand the everyday practices that contribute to a safer digital environment.",
    points: [
      "Phishing and social engineering",
      "Password and account security",
      "Safe browsing and email practices",
      "Recognizing suspicious activity",
    ],
    image: "/images/awareness-cybersecurity.jpg",
    className: "aw-topic-cyber",
  },
  {
    number: "02",
    category: "INFORMATION PROTECTION",
    title: "Data Privacy & Protection",
    description:
      "Build a better understanding of personal information, responsible data handling and the importance of protecting sensitive information.",
    points: [
      "Personal and sensitive information",
      "Responsible data handling",
      "Privacy responsibilities",
      "Common data protection risks",
    ],
    image: "/images/awareness-privacy.jpeg",
    className: "aw-topic-privacy",
  },
  {
    number: "03",
    category: "EMERGING TECHNOLOGY",
    title: "AI Awareness & Responsible Use",
    description:
      "Introduce employees to artificial intelligence, its opportunities, potential risks and the importance of responsible organizational use.",
    points: [
      "Understanding AI in the workplace",
      "Responsible use of AI tools",
      "Data confidentiality and AI",
      "AI risks and human oversight",
    ],
    image: "/images/awareness-ai.jpg",
    className: "aw-topic-ai",
  },
  {
    number: "04",
    category: "ORGANIZATIONAL RESILIENCE",
    title: "Business Continuity Awareness",
    description:
      "Help teams understand how disruptions affect business operations and why individual responsibilities matter during unexpected situations.",
    points: [
      "Understanding business disruptions",
      "Roles and responsibilities",
      "Communication during disruption",
      "Continuity and recovery awareness",
    ],
    image: "/images/awareness-continuity.jpg",
    className: "aw-topic-continuity",
  },
  {
    number: "05",
    category: "GOVERNANCE & COMPLIANCE",
    title: "Governance, Risk & Compliance",
    description:
      "Develop awareness of organizational policies, risk responsibilities, ethical conduct and the importance of following established requirements.",
    points: [
      "Understanding organizational policies",
      "Risk awareness and accountability",
      "Ethical conduct and responsibilities",
      "Compliance in everyday activities",
    ],
    image: "/images/awareness-governance.jpg",
    className: "aw-topic-governance",
  },
];

const audiences = [
  {
    number: "01",
    title: "Employees & Staff",
    description:
      "Build awareness of everyday risks, responsibilities and practices that contribute to a more informed workforce.",
    icon: "people",
  },
  {
    number: "02",
    title: "Management & Leadership",
    description:
      "Strengthen understanding of organizational risks, accountability and the importance of informed decision-making.",
    icon: "leadership",
  },
  {
    number: "03",
    title: "Technical Teams",
    description:
      "Reinforce awareness of security, information protection and operational responsibilities within technical environments.",
    icon: "technology",
  },
  {
    number: "04",
    title: "Organizations & Departments",
    description:
      "Create shared understanding across teams through awareness sessions aligned with organizational priorities.",
    icon: "organization",
  },
];

function AwarenessIcon({ type }) {
  const icons = {
    people: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    leadership: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        <path d="M12 12v4m-2-2h4" />
      </>
    ),
    technology: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8m-4-4v4M7 9h10M7 12h6" />
      </>
    ),
    organization: (
      <>
        <path d="M3 21h18M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-6h6v6M9 10h.01M15 10h.01" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
}

function AwarenessSessions() {
  return (
    <div className="awareness-page">

      {/* HERO */}
      <section className="aw-hero">
        <div className="aw-hero-image" />
        <div className="aw-hero-overlay" />
        <div className="aw-hero-pattern" />

        <div className="aw-container aw-hero-content">

          <div className="aw-hero-copy">
            <div className="aw-hero-label">
              <span />
              ORGANIZATIONAL AWARENESS & DEVELOPMENT
            </div>

            <span className="aw-hero-eyebrow">
              KNOWLEDGE THAT CREATES AWARENESS
            </span>

            <h1>
              Awareness Today.
              <span>Better Decisions</span>
              Tomorrow.
            </h1>

            <p>
              Empower your people with the knowledge to recognize risks,
              understand their responsibilities and make informed decisions
              in an increasingly connected and changing world.
            </p>

            <div className="aw-hero-actions">
              <a href="#awareness-topics" className="aw-btn-primary">
                Explore Awareness Topics
                <span>↗</span>
              </a>

              <a href="#awareness-enquiry" className="aw-btn-outline">
                Discuss a Session
              </a>
            </div>

            <div className="aw-hero-note">
              <span className="aw-note-line" />
              <span>
                INFORMED PEOPLE. STRONGER ORGANIZATIONS.
              </span>
            </div>
          </div>

          <div className="aw-hero-side">
            <div className="aw-hero-side-top">
              <span>PAKNS / AWARENESS</span>
              <span>01 — 05</span>
            </div>

            <div className="aw-hero-side-message">
              <span>THE POWER OF KNOWLEDGE</span>
              <strong>
                Awareness is not just knowing.
                It is knowing what to do.
              </strong>
              <i />
            </div>
          </div>
        </div>

        <div className="aw-hero-bottom">
          <div className="aw-container">
            <span>PAKNS / AWARENESS SESSIONS</span>
            <span>BUILD UNDERSTANDING. ENCOURAGE RESPONSIBILITY.</span>
          </div>
        </div>
      </section>


      {/* INTRODUCTION */}
      <section className="aw-intro">
        <div className="aw-intro-decoration" />

        <div className="aw-container aw-intro-layout">

          <div className="aw-intro-heading">
            <span className="aw-kicker">
              <i /> WHY AWARENESS MATTERS
            </span>

            <span className="aw-intro-index">KNOWLEDGE / RESPONSIBILITY / ACTION</span>

            <h2>
              Stronger Organizations
              <span>Begin With</span>
              <strong>Informed People.</strong>
            </h2>

            <div className="aw-intro-bottom-line">
              <span />
              <small>MAKE AWARENESS PART OF YOUR CULTURE</small>
            </div>
          </div>

          <div className="aw-intro-content">
            <div className="aw-intro-image">
              <div className="aw-intro-image-overlay" />

              <div className="aw-image-label">
                <span>KNOWLEDGE IN ACTION</span>
                <span>PAKNS / 01</span>
              </div>

              <div className="aw-image-caption">
                <span>BEYOND INFORMATION</span>
                <h3>
                  Create a culture
                  of awareness.
                </h3>
              </div>
            </div>

            <div className="aw-intro-text">
              <p className="aw-intro-lead">
                Organizational security and resilience are not only
                dependent on technology, policies or systems. People
                play an important role in how organizations identify
                and respond to risks.
              </p>

              <p>
                Awareness sessions help individuals understand the
                challenges around them, recognize potential threats
                and become more conscious of their responsibilities.
              </p>

              <p>
                PAKNS aims to support organizations through focused
                awareness sessions covering cybersecurity, privacy,
                artificial intelligence, business continuity and
                governance-related subjects.
              </p>

              <a href="#awareness-topics" className="aw-text-link">
                Discover the awareness areas
                <span>↗</span>
              </a>
            </div>
          </div>

        </div>
      </section>


      {/* AWARENESS TOPICS */}
      <section className="aw-topics" id="awareness-topics">

        <div className="aw-container">

          <div className="aw-topics-heading">
            <div>
              <span className="aw-kicker">
                <i /> AREAS OF AWARENESS
              </span>

              <h2>
                Knowledge for
                <span>Today's Challenges.</span>
              </h2>
            </div>

            <div className="aw-topics-heading-side">
              <span>EXPLORE THE KEY AREAS</span>
              <p>
                Explore awareness subjects that help people better
                understand the risks, responsibilities and challenges
                affecting today's organizations.
              </p>
            </div>
          </div>


          <div className="aw-topic-grid">
            {awarenessTopics.map((topic) => (
              <article
                className={`aw-topic-card ${topic.className}`}
                key={topic.number}
              >
                <div
                  className="aw-topic-image"
                  style={{ backgroundImage: `url("${topic.image}")` }}
                />

                <div className="aw-topic-image-shade" />

                <div className="aw-topic-top">
                  <span>{topic.number} / 05</span>
                  <span className="aw-topic-arrow">↗</span>
                </div>

                <div className="aw-topic-content">
                  <span className="aw-topic-category">
                    {topic.category}
                  </span>

                  <h3>{topic.title}</h3>

                  <p>{topic.description}</p>

                  <div className="aw-topic-divider" />

                  <span className="aw-topic-includes">
                    SESSION THEMES MAY INCLUDE
                  </span>

                  <ul>
                    {topic.points.map((point) => (
                      <li key={point}>
                        <span>+</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <a href="#awareness-enquiry">
                    Discuss this topic
                    <span>↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="aw-topics-footnote">
            <span>NOTE / 01</span>
            <p>
              Session subjects and discussion areas can be considered
              according to organizational interests and requirements.
            </p>
          </div>

        </div>
      </section>


      {/* WHO SHOULD PARTICIPATE */}
      <section className="aw-audience">

        <div className="aw-container">

          <div className="aw-audience-heading">
            <span className="aw-kicker">
              <i /> DESIGNED AROUND PEOPLE
            </span>

            <h2>
              Awareness Has a Role
              <span>At Every Level.</span>
            </h2>

            <p>
              Different roles face different responsibilities.
              Awareness can help bring people together around a
              shared understanding of organizational priorities.
            </p>
          </div>


          <div className="aw-audience-layout">

            <div className="aw-audience-feature">
              <div className="aw-audience-feature-image" />
              <div className="aw-audience-feature-overlay" />

              <div className="aw-audience-feature-content">
                <span>ONE ORGANIZATION. SHARED RESPONSIBILITY.</span>
                <h3>
                  Awareness
                  belongs to
                  everyone.
                </h3>
                <p>
                  Build a shared understanding of the risks,
                  responsibilities and decisions that matter.
                </p>
              </div>

              <div className="aw-audience-feature-number">04</div>
            </div>


            <div className="aw-audience-list">
              {audiences.map((audience) => (
                <article className="aw-audience-item" key={audience.number}>
                  <div className="aw-audience-icon">
                    <AwarenessIcon type={audience.icon} />
                  </div>

                  <div className="aw-audience-item-content">
                    <span>{audience.number} / PARTICIPANTS</span>
                    <h3>{audience.title}</h3>
                    <p>{audience.description}</p>
                  </div>

                  <span className="aw-audience-item-arrow">↗</span>
                </article>
              ))}
            </div>

          </div>
        </div>
      </section>


      {/* SESSION APPROACH */}
      <section className="aw-approach">

        <div className="aw-container">

          <div className="aw-approach-heading">
            <span className="aw-kicker">
              <i /> FROM KNOWLEDGE TO ACTION
            </span>

            <h2>
              Make Awareness
              <span>Meaningful.</span>
            </h2>

            <p>
              An effective awareness session should do more than
              introduce a subject. It should help participants
              understand why it matters and how it relates to
              their everyday responsibilities.
            </p>
          </div>


          <div className="aw-approach-steps">

            <article className="aw-step">
              <span className="aw-step-number">01</span>
              <div className="aw-step-icon">01</div>
              <span className="aw-step-label">UNDERSTAND</span>
              <h3>Introduce the Subject</h3>
              <p>
                Establish a clear understanding of the topic,
                its relevance and why it matters.
              </p>
            </article>

            <article className="aw-step">
              <span className="aw-step-number">02</span>
              <div className="aw-step-icon">02</div>
              <span className="aw-step-label">RECOGNIZE</span>
              <h3>Explore Real-World Risks</h3>
              <p>
                Discuss relevant situations, common challenges
                and potential risks participants may encounter.
              </p>
            </article>

            <article className="aw-step">
              <span className="aw-step-number">03</span>
              <div className="aw-step-icon">03</div>
              <span className="aw-step-label">RESPOND</span>
              <h3>Encourage Better Practices</h3>
              <p>
                Highlight practical considerations and actions
                that support responsible everyday decisions.
              </p>
            </article>

            <article className="aw-step">
              <span className="aw-step-number">04</span>
              <div className="aw-step-icon">04</div>
              <span className="aw-step-label">STRENGTHEN</span>
              <h3>Build Shared Awareness</h3>
              <p>
                Reinforce individual responsibilities and the
                importance of awareness across the organization.
              </p>
            </article>

          </div>

          <div className="aw-approach-bottom">
            <span>THE OBJECTIVE</span>
            <strong>
              Better understanding. Greater awareness.
              More informed decisions.
            </strong>
          </div>

        </div>
      </section>


      {/* FINAL BANNER */}
      <section className="aw-final-banner">
        <div className="aw-final-banner-image" />
        <div className="aw-final-banner-overlay" />

        <div className="aw-container aw-final-banner-content">
          <span>BUILD A CULTURE OF AWARENESS</span>

          <h2>
            The Right Knowledge
            <strong>Can Make a Difference.</strong>
          </h2>

          <p>
            Start a conversation about awareness sessions
            aligned with your organization's priorities.
          </p>

          <a href="#awareness-enquiry">
            Plan an Awareness Session
            <span>↗</span>
          </a>
        </div>
      </section>


      {/* CTA */}
      <div id="awareness-enquiry">
        <HomeCTA
          eyebrow="BUILD AWARENESS. STRENGTHEN YOUR PEOPLE."
          title="Let's Make Awareness Part of Your Organization."
          description="Discuss your organization's awareness requirements with PAKNS and explore sessions covering cybersecurity, data privacy, artificial intelligence, business continuity and governance."
          primaryText="Discuss an Awareness Session"
          primaryHref="/contact"
          secondaryText="Explore Our Services"
          secondaryHref="/services"
        />
      </div>

    </div>
  );
}

export default AwarenessSessions;
