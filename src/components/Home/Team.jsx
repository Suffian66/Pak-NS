
import React from "react";
import { FaLinkedinIn, FaEnvelope } from "react-icons/fa";

const teamMembers = [
  {
    id: "01",
    name: "Amjad Ali",
    role: "Managing Director",
    image: "/images/amjad.jpeg",
    email: "",
    linkedin: "",
  },
  {
    id: "02",
    name: "Salman Amjad",
    role: "Director Technology & Cyber Resilience",
    image: "/images/salman.jpeg",
    email: "",
    linkedin: "",
  },
  {
    id: "03",
    name: "Sohaib Siddiqui",
    role: "Chief Technology Officer",
    image: "/images/sohaib.jpeg",
    email: "",
    linkedin: "",
  },
  {
    id: "04",
    name: "Umer Ahmed",
    role: "Advisor Cybersecurity",
    image: "/images/umer.jpeg",
    email: "",
    linkedin: "",
  },
];


function SocialLinks({ member }) {
  return (
    <div className="team-social-links">
      {member.linkedin ? (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} LinkedIn`}
          title="LinkedIn"
        >
          <FaLinkedinIn />
        </a>
      ) : (
        <span className="team-social-placeholder" title="LinkedIn">
          <FaLinkedinIn />
        </span>
      )}

      {member.email ? (
        <a
          href={`mailto:${member.email}`}
          aria-label={`Email ${member.name}`}
          title="Email"
        >
          <FaEnvelope />
        </a>
      ) : (
        <span className="team-social-placeholder" title="Email">
          <FaEnvelope />
        </span>
      )}
    </div>
  );
}


export default function Team() {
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

          {/* ORIGINAL LEFT INTRODUCTION - UNCHANGED */}
          <div className="team-intro">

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

          {/* DIAGONAL LEADERSHIP SHOWCASE */}
          <div className="team-showcase">

            <div className="team-grid">

              {teamMembers.map((member, index) => (
                <article
                  className={`team-member team-member-${index + 1}`}
                  key={member.id}
                >

                  <div className="member-details">
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                    <SocialLinks member={member} />
                  </div>

                  <div className="member-visual">
                    <div className="member-background-shape"></div>

                    <img
                      src={member.image}
                      alt={member.name}
                      className="member-portrait"
                    />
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
