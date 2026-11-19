
import React, { useEffect, useRef } from "react";

const teamMembers = [
  {
    id: "01",
    name: "Team Member 01",
    role: "Leadership & Strategy",
    image: "/images/user.webp",
    expertise: "Strategic IT Advisory",
  },
  {
    id: "02",
    name: "Team Member 02",
    role: "IT Governance",
    image: "/images/user.webp",
    expertise: "Governance & Compliance",
  },
  {
    id: "03",
    name: "Team Member 03",
    role: "Technology Consultant",
    image: "/images/user.webp",
    expertise: "Enterprise Technology",
  },
  {
    id: "04",
    name: "Team Member 04",
    role: "Security Specialist",
    image: "/images/user.webp",
    expertise: "Cybersecurity & Risk",
  },
  {
    id: "05",
    name: "Team Member 05",
    role: "Infrastructure Specialist",
    image: "/images/user.webp",
    expertise: "Networks & Cloud",
  },
  {
    id: "06",
    name: "Team Member 06",
    role: "Business Continuity",
    image: "/images/user.webp",
    expertise: "BCMS & Resilience",
  },
  {
    id: "07",
    name: "Team Member 07",
    role: "Systems Consultant",
    image: "/images/user.webp",
    expertise: "Enterprise Systems",
  },
  {
    id: "08",
    name: "Team Member 08",
    role: "Training & Development",
    image: "/images/user.webp",
    expertise: "Professional Training",
  },
];

const MeetOurTeam = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("team-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = section.querySelectorAll(".team-reveal");
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="pakns-team" id="our-team" ref={sectionRef}>
      <div className="pakns-team-background">
        <span className="team-bg-circle circle-one" />
        <span className="team-bg-circle circle-two" />
        <span className="team-bg-line" />
      </div>

      <div className="pakns-team-container">

        {/* HEADING */}
        <div className="pakns-team-heading team-reveal">
          <div className="pakns-team-eyebrow">
            <span />
            THE PEOPLE BEHIND PAKNS
            <span />
          </div>

          <h2>
            Meet the Minds
            <span>Behind the Technology.</span>
          </h2>

          <p>
            Great technology starts with great people. Meet the
            professionals bringing together expertise, innovation
            and a shared commitment to excellence.
          </p>
        </div>

        {/* TEAM GRID */}
        <div className="pakns-team-grid">
          {teamMembers.map((member, index) => (
            <article
              className="pakns-team-card team-reveal"
              key={member.id}
              style={{ "--team-delay": `${index * 90}ms` }}
            >
              <div className="pakns-team-image">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                />

                <div className="team-image-overlay" />

                <span className="team-member-number">
                  {member.id}
                </span>

                <div className="team-hover-content">
                  <span>AREA OF EXPERTISE</span>
                  <strong>{member.expertise}</strong>
                </div>

                <div className="team-image-corner" />
              </div>

              <div className="pakns-team-info">
                <div className="team-info-line" />

                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM STATEMENT */}
        <div className="pakns-team-footer team-reveal">
          <div className="team-footer-line" />

          <div className="team-footer-content">
            <span>ONE VISION. ONE TEAM.</span>
            <h3>Different Expertise. Shared Purpose.</h3>
          </div>

          <div className="team-footer-mark">
            PAKNS<span>.</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default MeetOurTeam;
