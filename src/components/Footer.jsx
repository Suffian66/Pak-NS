
import React from "react";

const serviceLinks = [
  { label: "Governance Risk & Compliance", href: "/services/resilience-programs" },
  { label: "Business Continuity & Cyber Resilience", href: "/services/resilience-programs" },
  { label: "vCISO & Security Programs", href: "/services/ciso" },
  { label: "Cybersecurity", href: "/services/infrastructure" },
  { label: "IT Infrastructure", href: "/services/infrastructure" },
  // { label: "Essential Home Security", href: "/services/ciso" },
  { label: "Professional Development", href: "/professional-training" },
];

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "#services" },
  { label: "Leadership", href: "#team" },
  { label: "Contact Us", href: "/contact" },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18H5.8V9.7h2.5V18ZM7 8.6a1.45 1.45 0 1 1 0-2.9 1.45 1.45 0 0 1 0 2.9ZM18.2 18h-2.5v-4c0-1 0-2.2-1.3-2.2s-1.5 1-1.5 2.1V18h-2.5V9.7h2.4v1.1a2.65 2.65 0 0 1 2.4-1.3c2.6 0 3 1.7 3 3.9v4.6Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
      </svg>
    ),
  },
  // {
  //   name: "Instagram",
  //   href: "https://www.instagram.com/",
  //   icon: (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
  //       <rect x="3" y="3" width="18" height="18" rx="5" />
  //       <circle cx="12" cy="12" r="4" />
  //       <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
  //     </svg>
  //   ),
  // },
  // {
  //   name: "YouTube",
  //   href: "https://www.youtube.com/",
  //   icon: (
  //     <svg viewBox="0 0 24 24" fill="currentColor">
  //       <path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6 3.5-6 3.5Z" />
  //     </svg>
  //   ),
  // },
];

function FooterArrow() {
  return <span className="footer-link-arrow">↗</span>;
}

export default function Footer() {
  return (
    <footer className="pakns-footer">

      <div className="footer-glow footer-glow-one" />
      <div className="footer-glow footer-glow-two" />
      <div className="footer-grid-bg" />

      <div className="footer-container">

        {/* TOP CONTACT BANNER */}
        {/* <div className="footer-contact-banner">
          <div className="footer-banner-content">
            <span className="footer-overline">
              HAVE A PROJECT IN MIND?
            </span>

            <h2>
              Let's make technology
              <span> work for you.</span>
            </h2>

            <p>
              From strategic IT guidance to enterprise solutions,
              let's build a stronger, smarter and more resilient future
              for your organization.
            </p>
          </div>

          <a href="/contact" className="footer-banner-btn">
            Start a Conversation
            <span>↗</span>
          </a>

          <div className="footer-banner-decoration">
            <div className="footer-banner-ring ring-a" />
            <div className="footer-banner-ring ring-b" />
            <div className="footer-banner-ring ring-c" />
            <span className="footer-banner-cross">✳</span>
          </div>
        </div> */}

        {/* FOOTER MAIN CONTENT */}
        <div className="footer-main">

          {/* BRAND COLUMN */}
          <div className="footer-brand-column">


            <a href="/" className="footer-logo">
              <img
                src="/images/pakns-logo-dark.jpg"
                alt="PAKNS - Technology & Business Solutions"
                className="footer-logo-image"
              />
            </a>

            <p className="footer-link-column">
              Pakistan Netwrok Solutions (PakNS)

            </p>

            <p className="footer-brand-description">
              Empowering organizations through strategic technology advisory, cybersecurity, GRC, IT/OT
              resilience, business continuity, and professional development.

            </p>


            {/* <p className="footer-brand-description">
              Empowering organizations through strategic IT advisory,
              secure technology solutions, business continuity and
              professional development.
            </p> */}

            <div className="footer-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <span className="footer-brand-caption">
              TECHNOLOGY. GOVERNANCE. RESILIENCE.
            </span>
          </div>

          {/* COMPANY LINKS */}
          <div className="footer-link-column">
            <h3>Explore</h3>
            <span className="footer-heading-line" />

            <ul>
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>
                    <FooterArrow />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div className="footer-link-column footer-services-column">
            <h3>Our Services</h3>
            <span className="footer-heading-line" />

            <ul>
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>
                    <FooterArrow />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer-contact-column">
            <h3>Get in Touch</h3>
            <span className="footer-heading-line" />

            <p className="footer-contact-intro">
              Have a question or need expert guidance?
              We'd be happy to hear from you.
            </p>

            <div className="footer-contact-item">
              <span className="footer-contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <div>
                <small>EMAIL US</small>
                <a href="mailto:YOUR_EMAIL_ADDRESS">
                  info@pakns.com
                </a>
              </div>
            </div>

            <div className="footer-contact-item">
              <span className="footer-contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M21 16.5v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7 9.5a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2.1Z" />
                </svg>
              </span>
              <div>
                <small>CALL US</small>
                <a href="tel:YOUR_PHONE_NUMBER">
                  +92 333 311 8404
                </a>
              </div>
            </div>

            <div className="footer-contact-item">
              <span className="footer-contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <div>
                <small>OUR LOCATION</small>
                <span>Karachi, Pakistan</span>
              </div>
            </div>

            <a href="/contact" className="footer-contact-link">
              Contact our team <span>→</span>
            </a>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="footer-bottom">

          {/* <p>
            © {new Date().getFullYear()} 2019 - 2027 PakNS. All rights reserved.
          </p>

          <div className="footer-bottom-links">
            <a href="/privacy-policy">Privacy Policy</a>
            <span />
            <a href="/terms-and-conditions">Terms & Conditions</a>
          </div> */}

          <a href="#top" className="footer-back-top">
            BACK TO TOP <span>↑</span>
          </a>

        </div>

      </div>
    </footer>
  );
}
