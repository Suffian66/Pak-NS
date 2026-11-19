
// import React from "react";

// const Footer = () => {
//   const services = [
//     "IT Consultancy & Advisory Services",
//     "Professional Training & Certification",
//     "Business Application Solutions",
//     "IT Infrastructure",
//   ];

//   const quickLinks = [
//     { name: "Home", link: "/" },
//     { name: "About Us", link: "/about" },
//     { name: "Our Services", link: "/services" },
//     { name: "Contact Us", link: "/contact" },
//   ];

//   return (
//     <footer className="footer">

//       {/* Decorative Background */}
//       <div className="footer-glow"></div>

//       <div className="footer-container">

//         {/* Main Footer */}
//         <div className="footer-main">

//           {/* Company Information */}
//           <div className="footer-brand">

//           <a href="/" className="footer-logo">
//             <img src="/images/pakns-logo.png" alt="Company Logo" />
//           </a>

//             <p className="footer-tagline">
//               Technology. Innovation. Excellence.
//             </p>

//             <p className="footer-description">
//               Empowering businesses with innovative IT solutions,
//               professional expertise, and reliable technology
//               services. We help organizations grow through
//               smarter technology.
//             </p>

//             {/* Social Media */}
//             <div className="footer-socials">

//               <a href="#" aria-label="Facebook">
//                 <i className="footer-social-icon">f</i>
//               </a>

//               <a href="#" aria-label="Instagram">
//                 <svg viewBox="0 0 24 24">
//                   <rect x="3" y="3" width="18" height="18" rx="5" />
//                   <circle cx="12" cy="12" r="4" />
//                   <circle cx="17.5" cy="6.5" r="1" />
//                 </svg>
//               </a>

//               <a href="#" aria-label="LinkedIn">
//                 <i className="footer-social-icon">in</i>
//               </a>

//               <a href="#" aria-label="YouTube">
//                 <svg viewBox="0 0 24 24">
//                   <rect x="2" y="5" width="20" height="14" rx="4" />
//                   <path d="m10 9 5 3-5 3z" />
//                 </svg>
//               </a>

//             </div>

//           </div>


//           {/* Quick Links */}
//           <div className="footer-column">

//             <h3>Quick Links</h3>

//             <ul>
//               {quickLinks.map((item, index) => (
//                 <li key={index}>
//                   <a href={item.link}>
//                     <span className="footer-link-arrow">›</span>
//                     {item.name}
//                   </a>
//                 </li>
//               ))}
//             </ul>

//           </div>


//           {/* Services */}
//           <div className="footer-column footer-services">

//             <h3>Our Services</h3>

//             <ul>
//               {services.map((service, index) => (
//                 <li key={index}>
//                   <a href="/services">
//                     <span className="footer-link-arrow">›</span>
//                     {service}
//                   </a>
//                 </li>
//               ))}
//             </ul>

//           </div>


//           {/* Contact Information */}
//           <div className="footer-column footer-contact">

//             <h3>Get In Touch</h3>

//             <div className="footer-contact-item">
//               <div className="contact-icon">
//                 <svg viewBox="0 0 24 24">
//                   <rect x="3" y="5" width="18" height="14" rx="2" />
//                   <path d="m3 7 9 6 9-6" />
//                 </svg>
//               </div>

//               <div>
//                 <span>Email Us</span>
//                 <a href="mailto:your-email@example.com">
//                   your-email@example.com
//                 </a>
//               </div>
//             </div>


//             <div className="footer-contact-item">
//               <div className="contact-icon">
//                 <svg viewBox="0 0 24 24">
//                   <path d="M22 16.92v3a2 2 0 0 1-2.18 2
//                   19.79 19.79 0 0 1-8.63-3.07
//                   19.5 19.5 0 0 1-6-6
//                   19.79 19.79 0 0 1-3.07-8.67
//                   A2 2 0 0 1 4.11 2h3a2 2 0 0 1
//                   2 1.72c.12.96.36 1.9.7 2.8
//                   a2 2 0 0 1-.45 2.11L8.09 9.91
//                   a16 16 0 0 0 6 6l1.27-1.27
//                   a2 2 0 0 1 2.11-.45
//                   c.9.34 1.84.58 2.8.7
//                   a2 2 0 0 1 1.73 2.03z" />
//                 </svg>
//               </div>

//               <div>
//                 <span>Call Us</span>
//                 <a href="tel:+00000000000">
//                   +00 000 0000000
//                 </a>
//               </div>
//             </div>


//             <div className="footer-contact-item">
//               <div className="contact-icon">
//                 <svg viewBox="0 0 24 24">
//                   <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
//                   <circle cx="12" cy="10" r="2.5" />
//                 </svg>
//               </div>

//               <div>
//                 <span>Our Location</span>
//                 <p>Your Business Address</p>
//               </div>
//             </div>

//           </div>

//         </div>


//         {/* Footer Bottom */}
//         <div className="footer-bottom">

//           <p>
//             © {new Date().getFullYear()} YOUR BRAND.
//             All Rights Reserved.
//           </p>

//           <div className="footer-bottom-links">
//             <a href="/privacy-policy">Privacy Policy</a>
//             <span></span>
//             <a href="/terms">Terms & Conditions</a>
//           </div>

//           <p className="footer-credit">
//             Designed with <span>♥</span>
//           </p>

//         </div>

//       </div>

//     </footer>
//   );
// };

// export default Footer;
