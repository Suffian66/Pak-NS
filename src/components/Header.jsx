
import React, { useState } from "react";
import TopBar from "./Topbar";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setSolutionsOpen(false);
  };

  const toggleSolutions = () => {
    setSolutionsOpen((prev) => !prev);
  };

  return (
    <>
      {/* <TopBar /> */}

      <header className="pakns-header">
        <div className="pakns-nav-container">

          {/* Logo */}
          <a href="/" className="pakns-logo" onClick={closeMenu}>
            <img
              src="/images/pakns-logo.png"
              alt="PAKNS - Professional IT Solutions"
            />
          </a>

          {/* Navigation */}
          <nav
            id="pakns-navigation"
            className={`pakns-nav ${menuOpen ? "nav-open" : ""}`}
          >
            <a href="/" className="nav-link active" onClick={closeMenu}>
              Home
            </a>

            <div
              className={`nav-dropdown ${solutionsOpen ? "dropdown-open" : ""
                }`}
            >
              <button
                type="button"
                className="nav-link nav-dropdown-trigger"
                onClick={toggleSolutions}
                aria-expanded={solutionsOpen}
                aria-haspopup="true"
              >
                Company
                <span className="dropdown-arrow" aria-hidden="true">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>

              <div className="nav-dropdown-menu">
                <a href="/about" onClick={closeMenu}>
                  <span className="dropdown-item-number">01</span>
                  <span>
                    <strong>Company Overview</strong>
                    <small>Who we are, what we do & our vision</small>
                  </span>
                  <span className="dropdown-item-arrow">↗</span>
                </a>

                <a href="/why-pakns" onClick={closeMenu}>
                  <span className="dropdown-item-number">02</span>
                  <span>
                    <strong>Why PakNS?</strong>
                    <small>Our expertise, approach & commitment</small>
                  </span>
                  <span className="dropdown-item-arrow">↗</span>
                </a>

                <a href="/leadership" onClick={closeMenu}>
                  <span className="dropdown-item-number">03</span>
                  <span>
                    <strong>Leadership</strong>
                    <small>The people driving our vision forward</small>
                  </span>
                  <span className="dropdown-item-arrow">↗</span>
                </a>

                <a href="/contact" onClick={closeMenu}>
                  <span className="dropdown-item-number">04</span>
                  <span>
                    <strong>Contact</strong>
                    <small>Let's connect and explore opportunities</small>
                  </span>
                  <span className="dropdown-item-arrow">↗</span>
                </a>
              </div>
            </div>


            {/* Solutions Dropdown */}
            <div
              className={`nav-dropdown ${solutionsOpen ? "dropdown-open" : ""
                }`}
            >
              <button
                type="button"
                className="nav-link nav-dropdown-trigger"
                onClick={toggleSolutions}
                aria-expanded={solutionsOpen}
                aria-haspopup="true"
              >
                Services
                <span className="dropdown-arrow" aria-hidden="true">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>

              <div className="nav-dropdown-menu">
                <a href="/services/ciso" onClick={closeMenu}>
                  <span className="dropdown-item-number">01</span>
                  <span>
                    <strong>vCISO & Security Programs</strong>
                    <small>Strategic cybersecurity leadership & risk management</small>
                  </span>
                  <span className="dropdown-item-arrow">↗</span>
                </a>

                <a href="/services/resilience-programs" onClick={closeMenu}>
                  <span className="dropdown-item-number">02</span>
                  <span>
                    <strong>Business Continuity & Resilience Programs (IT & OT)</strong>
                    <small>Operational resilience, continuity & recovery planning</small>
                  </span>
                  <span className="dropdown-item-arrow">↗</span>
                </a>

                <a href="/services/infrastructure" onClick={closeMenu}>
                  <span className="dropdown-item-number">03</span>
                  <span>
                    <strong>IT Infrastructure & Security Implementations</strong>
                    <small>Secure, reliable networks, systems & cloud environments</small>
                  </span>
                  <span className="dropdown-item-arrow">↗</span>
                </a>
              </div>
            </div>


            <div
              className={`nav-dropdown ${solutionsOpen ? "dropdown-open" : ""
                }`}
            >
              <button
                type="button"
                className="nav-link nav-dropdown-trigger"
                onClick={toggleSolutions}
                aria-expanded={solutionsOpen}
                aria-haspopup="true"
              >
                Training
                <span className="dropdown-arrow" aria-hidden="true">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>

              <div className="nav-dropdown-menu">

                <a href="/awareness-sessions" onClick={closeMenu}>
                  <span className="dropdown-item-number">01</span>
                  <span>
                    <strong>Awareness Sessions</strong>
                    <small>Build awareness & a trained personnel culture</small>
                  </span>
                  <span className="dropdown-item-arrow">↗</span>
                </a>

                <a href="/professional-training" onClick={closeMenu}>
                  <span className="dropdown-item-number">02</span>
                  <span>
                    <strong>PECB Professional Training (Individual & Corporate)</strong>
                    <small>Industry-recognized training & professional certification</small>
                  </span>
                  <span className="dropdown-item-arrow">↗</span>
                </a>
              </div>
            </div>

          </nav>

          {/* Desktop CTA */}
          <a href="/contact" className="nav-contact">
            Get a Quote
            {/* <span>↗</span> */}
          </a>

          {/* Mobile Toggle */}
          <button
            type="button"
            className={`pakns-menu-toggle ${menuOpen ? "menu-active" : ""
              }`}
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setSolutionsOpen(false);
            }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="pakns-navigation"
          >
            <span />
            <span />
            <span />
          </button>

        </div>
      </header>
    </>
  );
};

export default Header;
