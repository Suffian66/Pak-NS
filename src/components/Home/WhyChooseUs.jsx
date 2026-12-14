
import { ArrowUpRight, CarFront, ShieldCheck } from "lucide-react";

const WhyChooseUs = () => {
  return (
    <section className="pakns-why" id="why-us">
      <div className="pakns-why-container">

        <div className="pakns-why-content">

          {/* LEFT: SECTION INTRO */}
          <div className="pakns-why-intro-column">

            <div className="pakns-why-eyebrow">
              <span className="pakns-eyebrow-line" />
              SOLUTIONS
            </div>

            <h2>
              Technology That
              <span>Works For Your</span>
              <strong>Everyday Needs.</strong>
            </h2>

            <p className="pakns-why-intro">
              We develop practical technology solutions that simplify
              business operations and make everyday life more secure.
              From intelligent automobile management to modern home
              security, our solutions are designed around real-world needs.
            </p>

            <div className="pakns-why-note">
              <span className="pakns-why-note-line" />
              <p>
                Innovative thinking. Practical solutions.
                Technology that makes a difference.
              </p>
            </div>

          </div>

          {/* RIGHT: SOLUTION CARDS */}
          <div className="pakns-solutions-list">

            {/* SOLUTION 01 */}
            <div className="pakns-solution-item">

              <div className="pakns-solution-top">
                <span className="pakns-solution-number">01 /</span>

                <div className="pakns-solution-icon">
                  <CarFront />
                </div>

                <span className="pakns-solution-arrow">
                  <ArrowUpRight />
                </span>
              </div>

              <div className="pakns-solution-text">
                <span className="pakns-solution-label">
                  BUSINESS APPLICATION
                </span>

                <h3>Automobile Management System</h3>

                <p>
                  Simplify automobile business operations with a smart,
                  centralized management solution. Gain better control
                  over records, transactions, processes, and daily
                  activities while improving transparency and operational
                  efficiency for business owners and investors.
                </p>
              </div>

              <div className="pakns-solution-card-line" />

            </div>

            {/* SOLUTION 02 */}
            <div className="pakns-solution-item">

              <div className="pakns-solution-top">
                <span className="pakns-solution-number">02 /</span>

                <div className="pakns-solution-icon">
                  <ShieldCheck />
                </div>

                <span className="pakns-solution-arrow">
                  <ArrowUpRight />
                </span>
              </div>

              <div className="pakns-solution-text">
                <span className="pakns-solution-label">
                  SMART HOME TECHNOLOGY
                </span>

                <h3>Home Security & Parental Control</h3>

                <p>
                  Create a safer and more controlled home environment
                  with modern security and parental control features.
                  Help families monitor activities, manage access,
                  and maintain greater oversight with technology
                  designed for everyday peace of mind.
                </p>
              </div>

              <div className="pakns-solution-card-line" />

            </div>

          </div>

          {/* BOTTOM MESSAGE */}
          <div className="pakns-why-bottom">

            <div>
              <span className="pakns-bottom-label">
                BUILT AROUND REAL-WORLD NEEDS
              </span>

              <h3>
                Smarter Business.
                <span> Safer Homes.</span>
              </h3>
            </div>

            <a href="/contact" className="pakns-why-link">
              Let's Talk About Your Goals
              <ArrowUpRight />
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
