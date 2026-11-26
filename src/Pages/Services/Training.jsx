import { useState } from "react";
import HomeCTA from "../../components/Home/CTA";

const courseAreas = [
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    number: "01",
    title: "Cybersecurity & Information Security",
    description:
      "Develop the knowledge to protect information assets, manage cyber risks and strengthen organizational security practices.",
    courses: [
      {
        name: "ISO/IEC 27001",
        detail:
          "Information security management systems, security controls, risk treatment and continual improvement.",
        tags: ["Information Security", "ISMS"],
      },
      {
        name: "ISO/IEC 27002",
        detail:
          "Information security controls and practical guidance for implementing security measures.",
        tags: ["Security Controls"],
      },
      {
        name: "ISO/IEC 27005",
        detail:
          "Information security risk management, assessment, treatment and monitoring.",
        tags: ["Risk Management"],
      },
      {
        name: "ISO/IEC 27035",
        detail:
          "Information security incident management, preparation, detection, response and learning.",
        tags: ["Incident Management"],
      },
      {
        name: "PECB CISO",
        detail:
          "Professional development for information security leadership and management responsibilities.",
        tags: ["Security Leadership"],
      },
      {
        name: "Cloud Security",
        detail:
          "Security considerations, risks and controls for cloud-based environments.",
        tags: ["Cloud", "Security"],
      },
      {
        name: "Penetration Testing",
        detail:
          "Technical security testing concepts and methods for identifying vulnerabilities.",
        tags: ["Offensive Security"],
      },
      {
        name: "Lead Ethical Hacker",
        detail:
          "Ethical hacking concepts and techniques for assessing security weaknesses.",
        tags: ["Technical Cybersecurity"],
      },
      {
        name: "Digital Forensics Examiner",
        detail:
          "Digital evidence handling, forensic investigation and examination principles.",
        tags: ["Forensics"],
      },
    ],
  },
  {
    id: "continuity",
    label: "Business Continuity",
    number: "02",
    title: "Continuity, Resilience & Recovery",
    description:
      "Build organizational resilience and develop the capability to prepare for, respond to and recover from disruptive incidents.",
    courses: [
      {
        name: "ISO 22301",
        detail:
          "Business continuity management systems, business impact analysis, continuity strategies and recovery planning.",
        tags: ["Business Continuity", "BCMS"],
      },
      {
        name: "Disaster Recovery",
        detail:
          "Disaster recovery planning and the processes needed to restore technology and business operations.",
        tags: ["Recovery"],
      },
      {
        name: "Digital Operational Resilience Act (DORA)",
        detail:
          "Digital operational resilience, ICT risk management and resilience-related regulatory requirements.",
        tags: ["Digital Resilience"],
      },
      {
        name: "Operational Resilience Management",
        detail:
          "Approaches to identifying important business services and strengthening resilience against disruption.",
        tags: ["Operational Resilience"],
      },
    ],
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    number: "03",
    title: "Artificial Intelligence & Digital Transformation",
    description:
      "Understand AI governance, responsible adoption, risk management and the organizational implications of emerging technologies.",
    courses: [
      {
        name: "ISO/IEC 42001",
        detail:
          "Artificial intelligence management systems, governance, risk considerations and responsible AI management.",
        tags: ["AI Management"],
      },
      {
        name: "AI Professional",
        detail:
          "Professional knowledge and practical understanding of artificial intelligence concepts and applications.",
        tags: ["AI Skills"],
      },
      {
        name: "AI Risk Management",
        detail:
          "Identifying, evaluating and addressing risks associated with AI systems and their use.",
        tags: ["AI Risk"],
      },
      {
        name: "AI Manager",
        detail:
          "Managing AI initiatives, organizational adoption and AI-related responsibilities.",
        tags: ["AI Leadership"],
      },
      {
        name: "EU AI Governance",
        detail:
          "AI governance concepts and regulatory considerations in the European Union context.",
        tags: ["AI Governance"],
      },
      {
        name: "Digital Transformation",
        detail:
          "Frameworks and approaches for managing organizational digital transformation initiatives.",
        tags: ["Transformation"],
      },
    ],
  },
  {
    id: "privacy",
    label: "Data Privacy",
    number: "04",
    title: "Privacy & Data Protection",
    description:
      "Build awareness and expertise in privacy management, personal data protection and regulatory responsibilities.",
    courses: [
      {
        name: "ISO/IEC 27701",
        detail:
          "Privacy information management systems and the management of personal data protection responsibilities.",
        tags: ["Privacy Management"],
      },
      {
        name: "GDPR",
        detail:
          "General Data Protection Regulation principles, privacy obligations and personal data protection.",
        tags: ["Data Protection"],
      },
    ],
  },
  {
    id: "governance",
    label: "Governance & Risk",
    number: "05",
    title: "Governance, Risk & Compliance",
    description:
      "Strengthen organizational governance, risk oversight, compliance practices and management accountability.",
    courses: [
      {
        name: "ISO 31000",
        detail:
          "Risk management principles, framework development and risk assessment practices.",
        tags: ["Risk Management"],
      },
      {
        name: "ISO 37001",
        detail:
          "Anti-bribery management systems and organizational measures to prevent and address bribery.",
        tags: ["Anti-Bribery"],
      },
      {
        name: "ISO 37301",
        detail:
          "Compliance management systems, compliance obligations and continual improvement.",
        tags: ["Compliance"],
      },
      {
        name: "ISO/IEC 38500",
        detail:
          "Governance of information technology and the responsibilities of organizational leadership.",
        tags: ["IT Governance"],
      },
      {
        name: "Management Systems Internal Auditor",
        detail:
          "Internal audit principles and practices for evaluating management systems.",
        tags: ["Internal Audit"],
      },
    ],
  },
  {
    id: "quality",
    label: "Quality & Management",
    number: "06",
    title: "Quality, Management & Other Standards",
    description:
      "Explore management system standards and professional disciplines that support quality, service delivery, safety and sustainability.",
    courses: [
      {
        name: "ISO 9001",
        detail:
          "Quality management systems, process consistency, customer focus and continual improvement.",
        tags: ["Quality Management"],
      },
      {
        name: "ISO/IEC 20000",
        detail:
          "IT service management systems and the delivery of effective technology services.",
        tags: ["IT Service Management"],
      },
      {
        name: "ISO 45001",
        detail:
          "Occupational health and safety management systems.",
        tags: ["Health & Safety"],
      },
      {
        name: "ISO 14001",
        detail:
          "Environmental management systems and environmental performance improvement.",
        tags: ["Environment"],
      },
      {
        name: "ISO 50001",
        detail:
          "Energy management systems and energy performance improvement.",
        tags: ["Energy Management"],
      },
      {
        name: "Six Sigma",
        detail:
          "Process improvement, quality enhancement and structured problem-solving approaches.",
        tags: ["Process Improvement"],
      },
    ],
  },
];

const courseLevels = [
  {
    title: "Management System Training",
    subtitle: "Build, implement and audit management systems",
    levels: [
      { name: "Foundation", days: "2", description: "Understand the fundamental concepts, principles and requirements of the subject." },
      { name: "Lead Implementer", days: "5", description: "Develop the knowledge to establish, implement, manage and improve a management system." },
      { name: "Lead Auditor", days: "5", description: "Develop the knowledge and skills to plan, conduct and manage management system audits." },
    ],
  },
  {
    title: "Manager Training",
    subtitle: "Develop management and leadership capabilities",
    levels: [
      { name: "Foundation", days: "2", description: "Learn the essential concepts, terminology and principles." },
      { name: "Manager", days: "3", description: "Develop practical knowledge for managing the subject area within an organization." },
      { name: "Lead Manager", days: "5", description: "Build advanced knowledge for leading and overseeing organizational initiatives." },
    ],
  },
  {
    title: "Non-ISO Training",
    subtitle: "Professional knowledge beyond ISO management systems",
    levels: [
      { name: "Foundation", days: "2", description: "Explore the core principles and essential subject knowledge." },
      { name: "Manager", days: "3", description: "Develop the skills needed to manage and apply the subject area." },
      { name: "Lead Manager", days: "5", description: "Develop advanced leadership and implementation knowledge." },
    ],
  },
  {
    title: "Technical Cybersecurity",
    subtitle: "Specialist technical and investigative learning paths",
    levels: [
      { name: "Offensive", days: "3", description: "Focus on offensive security concepts and security testing techniques." },
      { name: "Defensive", days: "5", description: "Explore defensive security practices and approaches to protecting systems." },
      { name: "Forensics", days: "5", description: "Develop knowledge of digital investigation and forensic examination." },
    ],
  },
];

const deliveryOptions = [
  {
    number: "01",
    title: "eLearning",
    type: "SELF-PACED ONLINE",
    description:
      "Access structured digital learning materials and study at a pace that suits your schedule.",
    points: [
      "Online learning access",
      "Flexible study schedule",
      "Learn from your preferred location",
      "Suitable for independent learners",
    ],
  },
  {
    number: "02",
    title: "Self-Study",
    type: "INDEPENDENT LEARNING",
    description:
      "Prepare independently using the relevant training course materials and your own study plan.",
    points: [
      "Study at your own pace",
      "Flexible learning location",
      "Digital course materials",
      "Ideal for experienced learners",
    ],
  },
  {
    number: "03",
    title: "In-Class Training",
    type: "TRAINER-LED",
    description:
      "Participate in structured face-to-face sessions with trainer guidance and interaction.",
    points: [
      "Direct trainer interaction",
      "Group discussions and activities",
      "Collaborative learning",
      "Real-time questions and feedback",
    ],
  },
  {
    number: "04",
    title: "Live Online Class",
    type: "VIRTUAL TRAINER-LED",
    description:
      "Join instructor-led sessions remotely and engage with trainers and fellow participants online.",
    points: [
      "Live online instruction",
      "Remote participation",
      "Interactive discussions",
      "Learn without travelling",
    ],
  },
];

function TrainingIcon({ type }) {
  const paths = {
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    brain: <><path d="M12 18V5a3 3 0 0 0-5.8-1A4 4 0 0 0 4 11a4 4 0 0 0 3 7h5Z" /><path d="M12 18V5a3 3 0 0 1 5.8-1A4 4 0 0 1 20 11a4 4 0 0 1-3 7h-5Z" /><path d="M8 8h.01M16 8h.01M8 14h.01M16 14h.01" /></>,
    continuity: <><path d="M20 7v5h-5" /><path d="M4 17v-5h5" /><path d="M5.6 9a7 7 0 0 1 11.7-2L20 12" /><path d="M18.4 15a7 7 0 0 1-11.7 2L4 12" /></>,
    privacy: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><path d="M12 14v3" /></>,
    governance: <><path d="M3 21h18M5 21V7l7-4 7 4v14" /><path d="M9 21v-6h6v6M9 9h.01M15 9h.01" /></>,
    quality: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
    classroom: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4M7 9h10M7 12h6" /></>,
    online: <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 22h8M12 18v4M8 10h8M8 13h5" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5Z" /><path d="M4 5.5v16M8 7h8M8 11h7" /></>,
    certificate: <><circle cx="12" cy="9" r="6" /><path d="m8 14-1 8 5-3 5 3-1-8" /><path d="m9.5 9 1.5 1.5 3-3" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type] || paths.certificate}
    </svg>
  );
}

function ProfessionalTraining() {
  const [activeArea, setActiveArea] = useState("cybersecurity");
  const [expandedCourse, setExpandedCourse] = useState(null);
  const [activeLevel, setActiveLevel] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    audience: "Individual professional",
    subject: "Cybersecurity",
    message: "",
  });

  const selectedArea = courseAreas.find((area) => area.id === activeArea);

  const updateForm = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const chooseCourse = (courseName, areaLabel) => {
    setFormData((previous) => ({
      ...previous,
      subject: areaLabel,
      message: `I would like to enquire about the ${courseName} training course.`,
    }));
    document.getElementById("training-enquiry")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Connect this form to your email or backend service before publishing.
  };

  return (
    <div className="professional-training-page">

      
{/* HERO */}
<section className="training-hero">
  <div className="training-hero-background" />
  <div className="training-hero-overlay" />
  <div className="training-hero-grid" />

  <div className="training-hero-container">
    <div className="training-hero-copy">

      <div className="training-partner-label">
        <span className="training-partner-dot" />
        AUTHORIZED PECB TRAINING PARTNER
      </div>

      <span className="training-hero-eyebrow">
        PROFESSIONAL TRAINING & CERTIFICATION
      </span>

      <h1>
        Learn. Lead.
        <span> Get Certified.</span>
      </h1>

      <p>
        Advance your professional journey with internationally
        recognized training in cybersecurity, artificial intelligence,
        governance, business continuity, data privacy and more.
      </p>

      <div className="training-hero-actions">
        <a href="#training-catalogue" className="training-primary-btn">
          Explore Training Programs
          <TrainingIcon type="arrow" />
        </a>

        <a href="#training-enquiry" className="training-outline-btn">
          Enquire About Training
        </a>
      </div>

      <div className="training-hero-stats">
        <div>
          <strong>6</strong>
          <span>SUBJECT AREAS</span>
        </div>

        <i />

        <div>
          <strong>4</strong>
          <span>LEARNING FORMATS</span>
        </div>

        <i />

        <div>
          <strong>2–5</strong>
          <span>COURSE DAYS*</span>
        </div>
      </div>

      <small className="training-hero-footnote">
        *Duration depends on the selected course and level.
      </small>

    </div>
  </div>

  <div className="training-hero-bottom">
    <div className="training-hero-container">
      <span>PAKNS / PROFESSIONAL TRAINING</span>
      <span>KNOWLEDGE. CERTIFICATION. PROFESSIONAL GROWTH.</span>
    </div>
  </div>
</section>


      
{/* INTRO */}
<section className="training-intro">

<div className="training-intro-bg-pattern" />
<div className="training-intro-glow" />

<div className="training-container training-intro-layout">

  {/* LEFT: HEADLINE */}
  <div className="training-intro-heading">

    <div className="training-intro-kicker">
      <span className="training-kicker-dot" />
      YOUR NEXT PROFESSIONAL STEP
    </div>

    <span className="training-intro-index">
      LEARN. DEVELOP. LEAD.
    </span>

    <h2>
      Turn Knowledge
      <span> Into Professional</span>
      <strong>Advantage.</strong>
    </h2>

    <div className="training-intro-heading-bottom">
      <span />
      <span>BUILD EXPERTISE THAT MOVES YOU FORWARD</span>
    </div>

  </div>

  {/* RIGHT: IMAGE AND INTRODUCTION */}
  <div className="training-intro-visual">

    <div className="training-intro-photo" />
    <div className="training-intro-photo-overlay" />

    <div className="training-intro-photo-top">
      <span>PROFESSIONAL DEVELOPMENT</span>
      <span>01 / LEARNING</span>
    </div>

    <div className="training-intro-copy">

      <span className="training-intro-copy-label">
        KNOWLEDGE IS YOUR ADVANTAGE
      </span>

      <p className="training-intro-lead">
        In a rapidly changing business and technology environment,
        professional knowledge is a valuable asset.
      </p>

      <p>
        The right training helps individuals strengthen their expertise
        and enables organizations to build capable, confident teams.
      </p>

      <p>
        Through its authorized PECB training partnership, Pakistan
        Network Solutions connects professionals and organizations with
        learning pathways across internationally recognized standards
        and emerging professional disciplines.
      </p>

      <a href="#training-catalogue" className="training-inline-link">
        Explore the learning pathways
        <TrainingIcon type="arrow" />
      </a>

    </div>

    {/* PECB PARTNERSHIP LABEL */}
    <div className="training-intro-partner">
      <div className="training-intro-partner-mark">
        <img src="/images/PECB.png" alt="PECB" />
      </div>
      <div>
        <span>TRAINING PARTNERSHIP</span>
        <strong>Internationally Recognized Learning</strong>
      </div>
      <span className="training-partner-arrow">↗</span>
    </div>

  </div>

  {/* BACKGROUND WATERMARK */}
  <span className="training-intro-watermark">PAKNS</span>

</div>

</section>


      
{/* WHO IS IT FOR */}
{/* <section className="training-audience">
  <div className="training-container">

    <div className="training-audience-heading">
      <div className="training-audience-eyebrow">
        <span />
        TRAINING THAT FITS YOUR GOALS
      </div>

      <div className="training-audience-title-row">
        <h2>
          One Learning Journey.
          <span>Different Ambitions.</span>
        </h2>

        <p>
          Whether you're advancing your own career or developing
          your team's capabilities, the right knowledge creates
          opportunities for progress.
        </p>
      </div>
    </div>

    <div className="training-audience-grid">

      <article className="training-audience-card audience-individual">

        <div className="audience-card-top">
          <span className="audience-index">01 / INDIVIDUAL GROWTH</span>
          <span className="audience-card-icon">
            <TrainingIcon type="certificate" />
          </span>
        </div>

        <div className="audience-card-content">
          <span className="audience-card-label">
            FOR INDIVIDUAL PROFESSIONALS
          </span>

          <h3>
            Invest in Your
            <strong> Professional Growth.</strong>
          </h3>

          <p>
            Develop specialist knowledge, strengthen your professional
            profile and explore certification pathways aligned with
            your career ambitions.
          </p>

          <ul>
            <li>
              <TrainingIcon type="check" />
              Build subject-matter expertise
            </li>
            <li>
              <TrainingIcon type="check" />
              Explore internationally recognized standards
            </li>
            <li>
              <TrainingIcon type="check" />
              Choose a learning format that suits you
            </li>
          </ul>

          <a href="#training-catalogue">
            Find your training pathway
            <span><TrainingIcon type="arrow" /></span>
          </a>
        </div>

        <div className="audience-individual-watermark">01</div>

        <div className="audience-individual-orbit orbit-one" />
        <div className="audience-individual-orbit orbit-two" />

      </article>


      <article className="training-audience-card audience-corporate">

        <div className="audience-card-top">
          <span className="audience-index">02 / ORGANIZATIONAL GROWTH</span>
          <span className="audience-card-icon">
            <TrainingIcon type="governance" />
          </span>
        </div>

        <div className="audience-card-content">
          <span className="audience-card-label">
            FOR CORPORATE TEAMS
          </span>

          <h3>
            Build a More
            <strong> Capable Workforce.</strong>
          </h3>

          <p>
            Strengthen organizational knowledge with training aligned
            to your team's responsibilities, business priorities and
            professional development goals.
          </p>

          <ul>
            <li>
              <TrainingIcon type="check" />
              Develop team capabilities
            </li>
            <li>
              <TrainingIcon type="check" />
              Support governance and compliance awareness
            </li>
            <li>
              <TrainingIcon type="check" />
              Discuss suitable group training arrangements
            </li>
          </ul>

          <a href="#training-enquiry">
            Discuss corporate training
            <span><TrainingIcon type="arrow" /></span>
          </a>
        </div>

        <div className="audience-corporate-decoration">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="audience-corporate-watermark">02</div>

      </article>

    </div>
  </div>
</section> */}


      
{/* CATALOGUE */}
<section className="training-catalogue" id="training-catalogue">
  <div className="training-container">

    {/* SECTION HEADING */}
    <div className="training-catalogue-heading">

      <div className="training-catalogue-heading-main">
        <div className="training-catalogue-eyebrow">
          <span className="training-catalogue-eyebrow-line" />
          THE LEARNING DIRECTORY
          <span className="training-catalogue-eyebrow-number">03 / EXPLORE</span>
        </div>

        <h2>
          Find Your
          <span> Professional Learning Path.</span>
        </h2>
      </div>

      <div className="training-catalogue-heading-side">
        <span className="training-catalogue-side-label">
          KNOWLEDGE. SKILLS. PROGRESS.
        </span>
        <p>
          Explore key PECB training disciplines and example courses.
          Select a subject area to discover topics and programs relevant
          to your professional interests.
        </p>
        <div className="training-catalogue-heading-rule">
          <span />
        </div>
      </div>

    </div>


    {/* CATALOGUE EXPLORER */}
    <div className="training-catalogue-shell">

      {/* LEFT: SUBJECT NAVIGATION */}
      <aside className="training-area-sidebar">

        <div className="training-area-sidebar-heading">
          <span>01</span>
          <div>
            <strong>Explore Subjects</strong>
            <small>SELECT A LEARNING AREA</small>
          </div>
        </div>

        <div
          className="training-area-tabs"
          role="tablist"
          aria-label="Training subject areas"
        >
          {courseAreas.map((area) => {
            const isActive = activeArea === area.id;

            return (
              <button
                type="button"
                role="tab"
                id={`training-tab-${area.id}`}
                aria-selected={isActive}
                aria-controls="training-area-panel"
                className={isActive ? "active" : ""}
                key={area.id}
                onClick={() => {
                  setActiveArea(area.id);
                  setExpandedCourse(null);
                }}
              >
                <span className="training-area-tab-number">
                  {area.number}
                </span>

                <span className="training-area-tab-label">
                  {area.label}
                </span>

                <span className="training-area-tab-arrow">
                  <TrainingIcon type="arrow" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="training-area-sidebar-footer">
          <span className="training-sidebar-footer-mark">
            <TrainingIcon type="certificate" />
          </span>
          <div>
            <strong>Build your expertise.</strong>
            <span>Explore a pathway that moves you forward.</span>
          </div>
        </div>

      </aside>


      {/* RIGHT: SELECTED SUBJECT */}
      <div
        className="training-area-content"
        id="training-area-panel"
        role="tabpanel"
        aria-labelledby={`training-tab-${selectedArea.id}`}
        key={selectedArea.id}
      >

        {/* SUBJECT HEADER */}
        <div className="training-area-content-top">
          <div className="training-area-breadcrumb">
            <span>LEARNING DIRECTORY</span>
            <span className="training-breadcrumb-divider">/</span>
            <strong>{selectedArea.number}</strong>
          </div>

          <span className="training-area-course-count">
            <span className="training-count-dot" />
            {selectedArea.courses.length} EXAMPLE COURSES
          </span>
        </div>


        <div className="training-area-title-block">
          <div>
            <span className="training-area-title-kicker">
              EXPLORE THIS DISCIPLINE
            </span>

            <h3>{selectedArea.title}</h3>
          </div>

          <div className="training-area-title-symbol">
            <span>{selectedArea.number}</span>
            <div className="training-area-symbol-lines">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>

        <p className="training-area-description">
          {selectedArea.description}
        </p>


        {/* COURSE LIST */}
        <div className="training-course-section-heading">
          <span>COURSE EXAMPLES</span>
          <span>SELECT A COURSE TO EXPLORE</span>
        </div>

        <div className="training-course-list">
          {selectedArea.courses.map((course, index) => {
            const isOpen = expandedCourse === course.name;

            return (
              <article
                className={`training-course-item ${isOpen ? "is-open" : ""}`}
                key={course.name}
              >

                <button
                  type="button"
                  className="training-course-trigger"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setExpandedCourse(isOpen ? null : course.name)
                  }
                >
                  <span className="training-course-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="training-course-name">
                    {course.name}
                  </span>

                  <span className="training-course-toggle">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="training-course-details">

                    <p>{course.detail}</p>

                    <div className="training-course-tags">
                      {course.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="training-course-detail-footer">
                      <span>
                        INTERESTED IN THIS LEARNING PATH?
                      </span>

                      <button
                        type="button"
                        className="training-course-enquire"
                        onClick={() =>
                          chooseCourse(course.name, selectedArea.label)
                        }
                      >
                        Enquire about this course
                        <TrainingIcon type="arrow" />
                      </button>
                    </div>

                  </div>
                )}

              </article>
            );
          })}
        </div>


        {/* CATALOGUE NOTE */}
        <div className="training-catalogue-note">
          <span className="training-catalogue-note-icon">i</span>
          <p>
            Course examples are based on PECB's published training
            catalogue. Contact PAKNS to confirm current course availability,
            delivery options and upcoming schedules.
          </p>
        </div>

      </div>
    </div>


    {/* BOTTOM STRIP */}
    <div className="training-catalogue-bottom">
      <div className="training-catalogue-bottom-left">
        <span className="training-catalogue-bottom-mark">
          <TrainingIcon type="arrow" />
        </span>
        <div>
          <strong>Not sure where to begin?</strong>
          <span>Let's identify a suitable learning direction for your goals.</span>
        </div>
      </div>

      <a href="#training-enquiry">
        Talk to our training team
        <TrainingIcon type="arrow" />
      </a>
    </div>

  </div>
</section>


     
{/* COURSE LEVELS */}
<section className="training-levels">

<div className="training-levels-bg-grid" />
<div className="training-levels-glow training-levels-glow-one" />
<div className="training-levels-glow training-levels-glow-two" />

<div className="training-container">

  {/* SECTION HEADING */}
  <div className="training-levels-heading">

    <div className="training-levels-heading-top">
      <span className="training-levels-kicker">
        <span />
        UNDERSTAND THE COURSE STRUCTURE
      </span>

      <span className="training-levels-heading-index">
        LEARNING / 04
      </span>
    </div>

    <div className="training-levels-heading-layout">
      <h2>
        Choose the Right
        <span>Level of Expertise.</span>
      </h2>

      <p>
        Different training pathways are designed for different learning
        objectives. Explore the levels, learning focus and typical
        durations to identify a suitable starting point.
      </p>
    </div>

    <div className="training-levels-heading-line">
      <span />
    </div>

  </div>


  {/* LEVEL SELECTOR */}
  <div className="training-levels-selector">

    <div className="training-levels-selector-label">
      <span className="training-levels-selector-icon">
        <TrainingIcon type="certificate" />
      </span>

      <div>
        <strong>Explore Learning Levels</strong>
        <span>SELECT A TRAINING STRUCTURE</span>
      </div>
    </div>

    <div
      className="training-level-tabs"
      role="tablist"
      aria-label="Course level categories"
    >
      {courseLevels.map((group, index) => (
        <button
          type="button"
          role="tab"
          id={`training-level-tab-${index}`}
          aria-selected={activeLevel === index}
          aria-controls="training-level-panel"
          className={activeLevel === index ? "active" : ""}
          key={group.title}
          onClick={() => setActiveLevel(index)}
        >
          <span className="training-level-tab-number">
            0{index + 1}
          </span>

          <span className="training-level-tab-title">
            {group.title}
          </span>

          <span className="training-level-tab-arrow">
            <TrainingIcon type="arrow" />
          </span>
        </button>
      ))}
    </div>

  </div>


  {/* SELECTED LEVEL PANEL */}
  <div
    className="training-level-panel"
    id="training-level-panel"
    role="tabpanel"
    aria-labelledby={`training-level-tab-${activeLevel}`}
    key={activeLevel}
  >

    {/* PANEL HEADER */}
    <div className="training-level-panel-heading">

      <div className="training-level-panel-title">

        <span className="training-level-panel-kicker">
          <span />
          SELECTED TRAINING STRUCTURE
        </span>

        <h3>{courseLevels[activeLevel].title}</h3>

        <p>{courseLevels[activeLevel].subtitle}</p>

      </div>

      <div className="training-duration-mark">
        <div className="training-duration-mark-inner">
          <span>TYPICAL DURATION</span>
          <strong>2–5</strong>
          <span>DAYS</span>
        </div>

        <div className="training-duration-orbit" />
      </div>

      <span className="training-level-panel-watermark">
        0{activeLevel + 1}
      </span>

    </div>


    {/* LEVEL CARDS */}
    <div className="training-level-cards-wrap">

      <div className="training-level-cards-heading">
        <div>
          <span>YOUR LEARNING JOURNEY</span>
          <h4>Progress Through the Levels</h4>
        </div>

        <span className="training-level-card-count">
          {courseLevels[activeLevel].levels.length} LEARNING LEVELS
        </span>
      </div>

      <div className="training-level-progression">

        {courseLevels[activeLevel].levels.map((level, index) => (
          <article
            className={`training-level-card training-level-card-${index + 1}`}
            key={level.name}
          >

            <div className="training-level-card-top">
              <span className="training-level-step">
                STAGE 0{index + 1}
              </span>

              <span className="training-level-card-number">
                0{index + 1}
              </span>
            </div>

            <div className="training-level-card-duration">
              <strong>{level.days}</strong>
              <span>DAYS</span>
            </div>

            <div className="training-level-card-divider">
              <span />
            </div>

            <h4>{level.name}</h4>

            <p>{level.description}</p>

            <div className="training-level-card-footer">
              <span>LEARNING PATHWAY</span>
              <span className="training-level-card-footer-mark">
                <TrainingIcon type="arrow" />
              </span>
            </div>

          </article>
        ))}

      </div>

    </div>


    {/* PANEL NOTE */}
    <div className="training-level-note">
      <span className="training-level-note-icon">i</span>
      <p>
        Durations shown reflect the course structures published on
        the existing PAKNS page. Actual duration and certification
        requirements depend on the selected PECB course.
      </p>
    </div>

  </div>


  {/* BOTTOM STATEMENT */}
  <div className="training-levels-bottom">
    <span className="training-levels-bottom-line" />

    <p>
      <strong>The right level makes the difference.</strong>
      Choose a learning pathway that aligns with your professional objectives.
    </p>

    <a href="#training-enquiry">
      Find your learning path
      <TrainingIcon type="arrow" />
    </a>
  </div>

</div>
</section>


     
{/* DELIVERY FORMATS */}
<section className="training-delivery">
  <div className="training-container">

    <div className="training-delivery-heading">
      <div>
        <span className="training-section-kicker">
          LEARN YOUR WAY
        </span>
        <h2>
          Training Formats
          <span> Designed Around You.</span>
        </h2>
      </div>

      <p>
        Choose a learning experience that fits your schedule,
        preferred environment and learning style.
      </p>
    </div>

    <div className="training-delivery-grid">
      {deliveryOptions.map((option, index) => (
        <article
          className={`training-delivery-card delivery-card-${index + 1}`}
          key={option.number}
        >
          <div className="training-delivery-image" />

          <div className="training-delivery-overlay" />

          <div className="training-delivery-content">
            <div className="training-delivery-card-top">
              <span>{option.number}</span>

              <div className="training-delivery-icon">
                <TrainingIcon
                  type={
                    index === 0
                      ? "online"
                      : index === 1
                      ? "book"
                      : index === 2
                      ? "classroom"
                      : "online"
                  }
                />
              </div>
            </div>

            <div className="training-delivery-copy">
              <span className="training-delivery-type">
                {option.type}
              </span>

              <h3>{option.title}</h3>

              <p>{option.description}</p>

              <ul>
                {option.points.map((point) => (
                  <li key={point}>
                    <TrainingIcon type="check" />
                    {point}
                  </li>
                ))}
              </ul>

              <a href="#training-enquiry">
                Ask about this format
                <TrainingIcon type="arrow" />
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>

    <div className="training-delivery-footer">
      <span className="training-delivery-footer-mark">
        <TrainingIcon type="check" />
      </span>
      <p>
        Not sure which format suits you?
        <strong> Talk to our training team and find the right approach.</strong>
      </p>
      <a href="#training-enquiry">
        Get guidance <TrainingIcon type="arrow" />
      </a>
    </div>

  </div>
</section>


      {/* LEARNING JOURNEY */}
      {/* <section className="training-journey">
        <div className="training-container">
          <div className="training-journey-heading">
            <span className="training-section-kicker">YOUR LEARNING JOURNEY</span>
            <h2>From Training to Professional Recognition.</h2>
            <p>
              Understand the typical steps involved in progressing through a
              PECB training and certification pathway.
            </p>
          </div>
          <div className="training-journey-steps">
            <article>
              <span>01</span>
              <div className="training-journey-icon"><TrainingIcon type="book" /></div>
              <h3>Choose Your Course</h3>
              <p>Identify the subject area and training level that align with your goals.</p>
            </article>
            <article>
              <span>02</span>
              <div className="training-journey-icon"><TrainingIcon type="classroom" /></div>
              <h3>Complete Your Training</h3>
              <p>Participate through the selected learning format and complete the training.</p>
            </article>
            <article>
              <span>03</span>
              <div className="training-journey-icon"><TrainingIcon type="certificate" /></div>
              <h3>Take the Examination</h3>
              <p>Where applicable, proceed to the relevant PECB examination.</p>
            </article>
            <article>
              <span>04</span>
              <div className="training-journey-icon"><TrainingIcon type="shield" /></div>
              <h3>Apply for Certification</h3>
              <p>Successful candidates may apply for certification, subject to the applicable requirements.</p>
            </article>
          </div>
          <p className="training-journey-disclaimer">
            Examination, experience and certification eligibility requirements
            vary by credential. Refer to the relevant PECB course and
            certification rules for full details.
          </p>
        </div>
      </section> */}

      {/* PAKNS PARTNER */}
      <section className="training-partner">
        <div className="training-container training-partner-layout">
          <div className="training-partner-logo-panel">
            <img src="/images/PECB.png" alt="PECB logo" />
            <span>AUTHORIZED TRAINING PARTNER</span>
            <div className="training-partner-logo-line" />
            <strong>Pakistan Network Solutions</strong>
          </div>
          <div className="training-partner-copy">
            <span className="training-section-kicker">LEARN WITH PAKNS</span>
            <h2>
              Professional Learning.
              <span> Practical Business Value.</span>
            </h2>
            <p>
              As an authorized PECB training partner, Pakistan Network
              Solutions supports professionals and organizations exploring
              globally recognized training in technology, management systems,
              cybersecurity and other professional disciplines.
            </p>
            <div className="training-partner-points">
              <span><TrainingIcon type="check" /> Training pathways across multiple disciplines</span>
              <span><TrainingIcon type="check" /> Learning options for individuals and corporate teams</span>
              <span><TrainingIcon type="check" /> Professional development aligned with industry standards</span>
            </div>
            <a href="/contact" className="training-primary-btn">
              Enquire About PECB Training <TrainingIcon type="arrow" />
            </a>
          </div>
        </div>
      </section>

      {/* ENQUIRY */}
      {/* <section className="training-enquiry" id="training-enquiry">
        <div className="training-container training-enquiry-layout">
          <div className="training-enquiry-copy">
            <span className="training-section-kicker">LET'S PLAN YOUR NEXT STEP</span>
            <h2>
              Find the Training
              <span> That's Right for You.</span>
            </h2>
            <p>
              Tell us what you want to learn. Our team can help you explore
              suitable training pathways, delivery formats and course
              arrangements.
            </p>
            <div className="training-enquiry-aside">
              <span><TrainingIcon type="certificate" /></span>
              <div>
                <strong>Not sure which course to choose?</strong>
                <p>Share your professional goals and we can help you identify a suitable area to explore.</p>
              </div>
            </div>
            <div className="training-enquiry-contact">
              <span>PAKNS TRAINING ENQUIRIES</span>
              <a href="mailto:info@pakns.com">info@pakns.com</a>
              <a href="tel:+923333118404">+92-333-311-8404</a>
            </div>
          </div>

          <form className="training-enquiry-form" onSubmit={handleSubmit}>
            <div className="training-form-heading">
              <div>
                <span>TRAINING ENQUIRY</span>
                <h3>Tell Us What You Need.</h3>
              </div>
              <span className="training-form-number">01</span>
            </div>
            <p>Complete the details below and our team can follow up with you.</p>

            <div className="training-form-grid">
              <label>
                Full Name *
                <input name="name" value={formData.name} onChange={updateForm} placeholder="Your full name" required />
              </label>
              <label>
                Email Address *
                <input type="email" name="email" value={formData.email} onChange={updateForm} placeholder="you@company.com" required />
              </label>
              <label>
                Organization
                <input name="organization" value={formData.organization} onChange={updateForm} placeholder="Company or organization" />
              </label>
              <label>
                I am enquiring as
                <select name="audience" value={formData.audience} onChange={updateForm}>
                  <option>Individual professional</option>
                  <option>Corporate representative</option>
                  <option>Student</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="training-form-full">
                Training Subject
                <select name="subject" value={formData.subject} onChange={updateForm}>
                  {courseAreas.map((area) => <option key={area.id}>{area.label}</option>)}
                  <option>Not sure yet</option>
                </select>
              </label>
              <label className="training-form-full">
                Your Requirements
                <textarea name="message" value={formData.message} onChange={updateForm} placeholder="Tell us which course, training format or team requirements you would like to discuss." rows="4" />
              </label>
            </div>
            <div className="training-form-bottom">
              <span>* Required fields</span>
              <button type="submit">Submit Training Enquiry <TrainingIcon type="arrow" /></button>
            </div>
          </form>
        </div>
      </section> */}

      <HomeCTA
        eyebrow="INVEST IN KNOWLEDGE"
        title="The Next Step in Your Career Starts With Learning."
        description="Explore professional training opportunities with PAKNS and take your knowledge, capabilities and professional ambitions further."
        primaryText="Enquire About Training"
        primaryHref="/contact"
        secondaryText="Explore Our Services"
        secondaryHref="/services"
      />
    </div>
  );
}

export default ProfessionalTraining;
