import HomeCTA from "../../components/Home/CTA"

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    // Connect this form to your email service or backend.
  }

  return (
    <>
      {/* CONTACT HERO */}
      <section className="contact-hero">
        <div className="contact-hero-bg" />

        <div className="contact-hero-container">
          <div className="contact-hero-content">
            <span className="contact-eyebrow">
              <span />
              CONTACT PAKNS
            </span>

            <h1>
              Let's Start a
              <span> Conversation.</span>
            </h1>

            <p>
              Great solutions begin with understanding the right
              challenges. Tell us what you're looking to achieve,
              and let's explore how PAKNS can help.
            </p>

            <a href="#contact-form" className="contact-hero-button">
              Get in Touch
              <span>↘</span>
            </a>
          </div>

          <div className="contact-hero-note">
            <span className="contact-note-line" />
            STRATEGY · TECHNOLOGY · PROGRESS
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section className="contact-main" id="contact-form">
        <div className="contact-main-container">

          <div className="contact-information">
            <span className="contact-section-eyebrow">
              CONNECT WITH US
            </span>

            <h2>
              Tell Us What
              <span> You Have in Mind.</span>
            </h2>

            <p className="contact-information-intro">
              Whether you have a specific project in mind or simply
              want to explore possibilities, we'd be glad to hear
              from you. Share a few details and let's take the
              conversation forward.
            </p>

            <div className="contact-details-list">

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="5" width="18" height="14" rx="2"
                      stroke="currentColor" strokeWidth="1.7" />
                    <path d="M4 7L12 13L20 7"
                      stroke="currentColor" strokeWidth="1.7"
                      strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <span>EMAIL US</span>
                  <a href="mailto:YOUR_EMAIL_ADDRESS">
                    YOUR_EMAIL_ADDRESS
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 3H5C3.9 3 3 3.9 3 5C3 13.84 10.16 21 19 21C20.1 21 21 20.1 21 19V17L16.5 15L14.5 17.5C11.5 16.3 7.7 12.5 6.5 9.5L9 7.5L7 3Z"
                      stroke="currentColor" strokeWidth="1.7"
                      strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <span>CALL US</span>
                  <a href="tel:YOUR_PHONE_NUMBER">
                    YOUR_PHONE_NUMBER
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 10C20 15 12 21 12 21S4 15 4 10A8 8 0 1 1 20 10Z"
                      stroke="currentColor" strokeWidth="1.7" />
                    <circle cx="12" cy="10" r="2.5"
                      stroke="currentColor" strokeWidth="1.7" />
                  </svg>
                </div>
                <div>
                  <span>OUR LOCATION</span>
                  <p>YOUR BUSINESS ADDRESS</p>
                </div>
              </div>

            </div>

            <div className="contact-information-bottom">
              <span className="contact-status-dot" />
              <p>Let's discuss how technology can move your business forward.</p>
            </div>
          </div>

          {/* FORM */}
          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <div>
                <span>START A CONVERSATION</span>
                <h3>Send Us an Inquiry</h3>
              </div>
              <div className="contact-form-number">01</div>
            </div>

            <p className="contact-form-description">
              Fill in the details below and tell us a little about
              what you need.
            </p>

            <div className="contact-form-accent-line" />

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <label>
                  Your Name
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    required
                  />
                </label>

                <label>
                  Email Address
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    required
                  />
                </label>
              </div>

              <div className="contact-form-row">
                <label>
                  Phone Number
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                  />
                </label>

                <label>
                  Organization
                  <input
                    type="text"
                    name="organization"
                    placeholder="Company name (optional)"
                  />
                </label>
              </div>

              <label>
                What Can We Help You With?
                <select name="service" defaultValue="" required>
                  <option value="" disabled>Select a service</option>
                  <option value="IT Advisory & vCISO">IT Advisory & vCISO</option>
                  <option value="Infrastructure & Networks">Infrastructure & Networks</option>
                  <option value="Cybersecurity & Assurance">Cybersecurity & Assurance</option>
                  <option value="Business Continuity (BCMS)">Business Continuity (BCMS)</option>
                  <option value="Enterprise Management Systems">Enterprise Management Systems</option>
                  <option value="Cloud Services">Cloud Services</option>
                  <option value="Professional Training">Professional Training</option>
                  <option value="Other Inquiry">Other Inquiry</option>
                </select>
              </label>

              <label>
                Tell Us About Your Requirements
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Briefly describe your requirements or the challenges you're looking to address..."
                  required
                />
              </label>

              <div className="contact-form-bottom">
                <p>
                  Your information will only be used to respond
                  to your inquiry.
                </p>

                <button type="submit">
                  Submit Inquiry
                  <span>↗</span>
                </button>
              </div>
            </form>
          </div>

        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      {/* <section className="contact-process">
        <div className="contact-process-container">

          <div className="contact-process-heading">
            <span>WHAT HAPPENS NEXT</span>
            <h2>
              A Simple Start.
              <span> A Meaningful Conversation.</span>
            </h2>
          </div>

          <div className="contact-process-grid">

            <article className="contact-process-item">
              <span className="process-number">01</span>
              <h3>We Listen</h3>
              <p>
                We begin by understanding your organization,
                requirements and objectives.
              </p>
            </article>

            <article className="contact-process-item">
              <span className="process-number">02</span>
              <h3>We Explore</h3>
              <p>
                We discuss relevant approaches and identify
                potential solutions for your needs.
              </p>
            </article>

            <article className="contact-process-item">
              <span className="process-number">03</span>
              <h3>We Move Forward</h3>
              <p>
                Together, we define practical next steps
                towards meaningful progress.
              </p>
            </article>

          </div>
        </div>
      </section> */}
      <HomeCTA />
    </>
  )
}

export default Contact
