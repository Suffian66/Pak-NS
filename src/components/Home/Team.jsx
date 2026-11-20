
import React from "react";


const teamMembers = [
  { id: "01", name: "Alex Brown", role: "CEO & Founder", image: "/images/user.webp" },
  { id: "02", name: "Marina Doe", role: "Product Manager", image: "/images/user.webp" },
  { id: "03", name: "Michael Smith", role: "COO & Founder", image: "/images/user.webp" },
  { id: "04", name: "Sarah Johnson", role: "Senior Developer", image: "/images/user.webp" },
  { id: "05", name: "James Wilson", role: "UI/UX Designer", image: "/images/user.webp" },
  { id: "06", name: "Emma Davis", role: "Marketing Lead", image: "/images/user.webp" },
  { id: "07", name: "Daniel Lee", role: "Project Manager", image: "/images/user.webp" },
  { id: "08", name: "Sophia Clark", role: "Business Analyst", image: "/images/user.webp" },
];


export default function MeetOurTeam() {
  return (
    <section className="team-section">
      <div className="team-container">

        <div className="team-heading">
          <span className="team-eyebrow">
            <span className="eyebrow-line"></span>
            THE PEOPLE BEHIND THE PROGRESS
          </span>

          <h2>
            Meet Our <span>Team.</span>
          </h2>

          <p>
            Behind every successful solution is a team of passionate
            people bringing expertise, creativity and innovation together.
          </p>
        </div>

        <div className="team-content">

          <div className="team-intro">
            {/* <span className="team-big-number">08</span> */}
            <h3>
              Great minds.
              <br />
              One shared vision.
            </h3>
            <p>
              We bring together diverse skills and perspectives
              to create meaningful technology solutions.
            </p>
            <div className="team-line"></div>
            <span className="team-caption">
              PEOPLE · EXPERTISE · INNOVATION
            </span>
          </div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div
                className={`team-member team-member-${index + 1}`}
                key={member.id}
              >
                <span className="member-number">{member.id}</span>

                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>

                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>

                <span className="member-arrow">↗</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
