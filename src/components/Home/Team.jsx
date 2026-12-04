
import React from "react";

const teamMembers = [
  {
    id: "01",
    name: "Amjad Ali",
    role: "Managing Director",
    image: "/images/user.webp",
  },
  {
    id: "02",
    name: "Salman Amjad",
    role: "Director Technology & Cyber Resilience",
    image: "/images/user.webp",
  },
  {
    id: "03",
    name: "Adeel Ishaque",
    role: "Consulting Partner Enterprise Resource Planing (ERP)",
    image: "/images/user.webp",
  },
  {
    id: "04",
    name: "Sohaib Siddiqui",
    role: "Chief Technology Officer",
    image: "/images/user.webp",
  },
  {
    id: "05",
    name: "Muhammad Asim",
    role: "Consulting Partner HR & Resource Augnamtation",
    image: "/images/user.webp",
  },
  {
    id: "06",
    name: "Aymun Shahryer",
    role: "Consulting Partner Digital Presence",
    image: "/images/user.webp",
  },
  {
    id: "07",
    name: "Umer Ahmed",
    role: "Advisor Cybersecurity",
    image: "/images/user.webp",
  },
  {
    id: "08",
    name: "Syed Farhan",
    role: "Consulting Partner Application Development",
    image: "/images/user.webp",
  },
];

export default function MeetOurTeam() {
  return (
    <section className="team-section" id="team">
      <div className="team-container">

        {/* SECTION HEADING */}
        <div className="team-heading">
          <span className="team-eyebrow">
            <span className="eyebrow-line"></span>
            THE PEOPLE BEHIND THE PROGRESS
          </span>

          <h2>
            Our <span>Leadership</span>
          </h2>
        </div>

        <div className="team-content">

          {/* LEFT INTRODUCTION */}
          <div className="team-intro">

            <span className="team-intro-label">
              LEADERSHIP AT PAKNS
            </span>

            <h3>
              Experience,
              <br />
              Vision & Commitment
            </h3>

            <p>
              At PakNS, our leadership combines extensive industry experience
              with strategic insight and a commitment to excellence. We bring
              together expertise in technology, cybersecurity, governance,
              and business resilience to guide organizations through evolving
              challenges and opportunities. Our focus is on building trusted
              relationships, delivering practical solutions, and creating
              sustainable business value.
            </p>

            <div className="team-line"></div>

            <span className="team-caption">
              PEOPLE · EXPERTISE · INNOVATION
            </span>

          </div>

          {/* RIGHT ZIGZAG LEADERSHIP SHOWCASE */}
          <div className="team-showcase">

            <div className="team-grid">
              {teamMembers.map((member, index) => (
                <article
                  className={`team-member team-member-${index + 1}`}
                  key={member.id}
                >

                  {/* PORTRAIT */}
                  <div className="member-visual">

                    <span className="member-number">
                      {member.id}
                    </span>

                    <div className="member-background-shape"></div>

                    <span className="member-role-vertical">
                      {member.role}
                    </span>

                    <img
                      src={member.image}
                      alt={member.name}
                      className="member-portrait"
                    />

                  </div>

                  {/* INFORMATION PANEL */}
                  <div className="member-details">

                    <h3>{member.name}</h3>

                    <p>{member.role}</p>

                    <div className="member-social-line">
                      <span></span>
                      <span className="member-social-dot">P</span>
                      <span></span>
                    </div>

                  </div>

                </article>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
