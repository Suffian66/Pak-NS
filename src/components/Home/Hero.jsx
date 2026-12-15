import { Award, GraduationCap, Laptop } from "lucide-react";
import Header from "../Header";

const Hero = () => {

  return (
    <section className="pakns-hero">
      {/* Hero Content */}
      <main className="pakns-hero-main">
        <div className="pakns-hero-container">
          {/* Left Content */}
          <div className="pakns-hero-content">
            <div className="hero-eyebrow">
              {/* <span className="eyebrow-line"></span> */}
              <span className="hero-eyebrow-heading">PAKISTAN NETWORK SOLUTIONS</span>
              {/* <span>•</span> ENTERPRISE SOLUTIONS <span>•</span> TRAINING */}
            </div>
            <div className="hero-eyebrow">
              <span className="eyebrow-line"></span>
              ADVISORY & MANAGED SERVICES <span>•</span> DIGITAL TRANSFORMATION <span>•</span> PROFESSIONAL TRAINING SERVICES
            </div>

            <h1>
              <span>Cyber Resilience</span>
              <br />
              IT Governance
              <br />
              Technology (IT/OT)
              <br />
              <span>Professional Development</span>
            </h1>
            <h3 className="hero-heading-2">Empowering Organizations Through Secure Digital Transformation and Resilience</h3>
            <p className="hero-description">
              Pakistan Network Solutions (PakNS) empowers organizations to navigate digital transformation,
              strengthen cybersecurity, enhance IT/OT resilience, and ensure business continuity. We deliver
              strategic consultancy, technology advisory, and enterprise solutions that help organizations
              manage risks, secure critical infrastructure, and achieve sustainable business objectives.
              {/* <br/><br/>
            Beyond technology and consultancy, we strengthen workforce capabilities through professional
            training, cybersecurity awareness, and industry-recognized certification programs. */}
            </p>

            <div className="hero-actions">
              <a href="#services" className="hero-btn-primary">
                Explore Our Services
                <span>↗</span>
              </a>

              <a href="#training" className="hero-btn-secondary">
                Professional Training
                <span>↗</span>
              </a>
            </div>

            {/* <div className="hero-trust">
              <div className="trust-icon">✓</div>
              <span>Strategic IT Advisory</span>
              <div className="trust-divider"></div>

              <div className="trust-icon">✓</div>
              <span>Enterprise Solutions</span>
            </div> */}

          </div>


          {/* Right Technology Visual */}
          <div className="pakns-hero-visual pakns-network-visual">

            <div className="network-atmosphere" />
            <div className="network-orbit orbit-one" />
            <div className="network-orbit orbit-two" />
            <div className="network-orbit orbit-three" />

            {/* Main digital network globe */}
            <div className="network-globe">
              <svg viewBox="0 0 520 520" className="globe-svg" aria-hidden="true">
                <defs>
                  <radialGradient id="globeFill" cx="35%" cy="28%" r="75%">
                    <stop offset="0%" stopColor="#A9D7FF" stopOpacity=".32" />
                    <stop offset="55%" stopColor="#6FA8E8" stopOpacity=".14" />
                    <stop offset="100%" stopColor="#1B3766" stopOpacity=".05" />
                  </radialGradient>

                  <linearGradient id="globeStroke" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#D8F1FF" />
                    <stop offset="50%" stopColor="#8BC7FF" />
                    <stop offset="100%" stopColor="#5E91D5" />
                  </linearGradient>

                  <filter id="nodeGlow">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Globe body */}
                <circle cx="260" cy="260" r="190" fill="url(#globeFill)"
                  stroke="url(#globeStroke)" strokeWidth="1.5" opacity=".9" />

                {/* Latitude and longitude */}
                <ellipse cx="260" cy="260" rx="190" ry="75"
                  fill="none" stroke="#999999" strokeOpacity=".38" />
                <ellipse cx="260" cy="260" rx="190" ry="135"
                  fill="none" stroke="#999999" strokeOpacity=".24" />
                <ellipse cx="260" cy="260" rx="75" ry="190"
                  fill="none" stroke="#999999" strokeOpacity=".38" />
                <ellipse cx="260" cy="260" rx="135" ry="190"
                  fill="none" stroke="#999999" strokeOpacity=".24" />
                <path d="M70 260H450 M260 70V450"
                  stroke="#999999" strokeOpacity=".25" strokeDasharray="4 8" />

                {/* Connected network */}
                <g fill="none" stroke="#999999" strokeWidth="1.5" opacity=".8">
                  <path d="M145 175 215 125 300 155 365 115 400 205 350 280 385 355 290 390 205 345 120 315 145 175Z" />
                  <path d="M145 175 260 260 300 155" />
                  <path d="M215 125 260 260 365 115" />
                  <path d="M260 260 350 280 400 205" />
                  <path d="M260 260 205 345 120 315" />
                  <path d="M260 260 290 390 385 355" />
                  <path d="M145 175 120 315 M300 155 350 280" />
                </g>

                {/* Glowing connection nodes */}
                <g fill="#999999" filter="url(#nodeGlow)">
                  <circle cx="145" cy="175" r="5" />
                  <circle cx="215" cy="125" r="5" />
                  <circle cx="300" cy="155" r="6" />
                  <circle cx="365" cy="115" r="5" />
                  <circle cx="400" cy="205" r="5" />
                  <circle cx="350" cy="280" r="6" />
                  <circle cx="385" cy="355" r="5" />
                  <circle cx="290" cy="390" r="5" />
                  <circle cx="205" cy="345" r="6" />
                  <circle cx="120" cy="315" r="5" />
                </g>

                {/* Central hub */}
                <circle cx="260" cy="260" r="48" fill="#999999" fillOpacity=".12"
                  stroke="#999999" strokeOpacity=".75" strokeWidth="1.5" />
                <circle cx="260" cy="260" r="34" fill="#EAF6FF" />
                <path d="M244 260h32M260 244v32M249 249l22 22M271 249l-22 22"
                  stroke="#4667A3" strokeWidth="3" strokeLinecap="round" opacity=".8" />
              </svg>

              <div className="globe-label label-top">
                <span className="label-pulse" />
                CONNECTED SYSTEMS
              </div>
              <div className="globe-label label-bottom">
                <span>PAKNS</span>
                TECHNOLOGY ECOSYSTEM
              </div>
            </div>


            {/* Floating service indicators */}
            {/* <div className="network-service-tags">
              <div className="orbit-tag tag-security">
                <span className="tag-icon">◈</span>
                <span>CONSULTATION</span>
              </div>

              <div className="orbit-tag tag-cloud">
                <span className="tag-icon">◈</span>
                <span>INFRASTRUCTURE</span>
              </div>

              <div className="orbit-tag tag-governance">
                <span className="tag-icon">◈</span>
                <span>TRAINING</span>
              </div>
            </div> */}

          </div>

        </div>
      </main>

    </section>
  );
};

export default Hero;
