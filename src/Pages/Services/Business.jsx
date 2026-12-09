
// import { Link } from "react-router-dom";
// import HomeCTA from "../../components/Home/CTA";

// const automobileFeatures = [
//   {
//     number: "01",
//     title: "Vehicle Inventory",
//     description:
//       "Maintain organized records of vehicles, stock availability and inventory movement.",
//   },
//   {
//     number: "02",
//     title: "Bookings & Payments",
//     description:
//       "Manage customer bookings, payment records and transaction details in one system.",
//   },
//   {
//     number: "03",
//     title: "Documentation",
//     description:
//       "Keep essential vehicle, customer and dealership documentation organized and accessible.",
//   },
//   {
//     number: "04",
//     title: "Accounts Management",
//     description:
//       "Maintain financial records and monitor dealership transactions through a centralized platform.",
//   },
//   {
//     number: "05",
//     title: "Customer Relationship Management",
//     description:
//       "Organize customer information and support better dealership-customer relationships.",
//   },
//   {
//     number: "06",
//     title: "Analytics & Reporting",
//     description:
//       "Access detailed analytics, real-time reports and customizable dashboards for better visibility.",
//   },
// ];

// const inventoryFeatures = [
//   {
//     number: "01",
//     title: "Inventory In & Out",
//     description:
//       "Track stock receipts, issues and movement with updated inventory records.",
//   },
//   {
//     number: "02",
//     title: "Sales & Purchases",
//     description:
//       "Maintain sales and purchase records, including discounts, promotions and applicable taxes.",
//   },
//   {
//     number: "03",
//     title: "Expenses & Accounts",
//     description:
//       "Record business expenses and maintain organized accounting information with supporting reports.",
//   },
//   {
//     number: "04",
//     title: "Quotations",
//     description:
//       "Prepare and manage quotations while keeping business transactions organized.",
//   },
//   {
//     number: "05",
//     title: "HR Management Records",
//     description:
//       "Maintain employee and HR-related records within the business management environment.",
//   },
//   {
//     number: "06",
//     title: "Forecasting & Reporting",
//     description:
//       "Use inventory forecasting, real-time updates and comprehensive reports to support stock decisions.",
//   },
// ];

// const platformCapabilities = [
//   {
//     number: "01",
//     title: ".NET Application Development",
//     description:
//       "Purpose-built business applications developed using Microsoft .NET technologies to address organizational requirements.",
//     icon: "code",
//   },
//   {
//     number: "02",
//     title: "Application Customization",
//     description:
//       "Adapt existing applications, workflows and functionality to better reflect the way your organization operates.",
//     icon: "settings",
//   },
//   {
//     number: "03",
//     title: "System Integration",
//     description:
//       "Connect business applications with existing platforms and systems to support more consistent information flow.",
//     icon: "integration",
//   },
//   {
//     number: "04",
//     title: "Legacy System Modernization",
//     description:
//       "Modernize existing business systems and improve their suitability for changing operational needs.",
//     icon: "refresh",
//   },
//   {
//     number: "05",
//     title: "ERP Implementation & Support",
//     description:
//       "Support ERP implementation, customization and ongoing system assistance to improve business-process management.",
//     icon: "erp",
//   },
//   {
//     number: "06",
//     title: "Enterprise Application Solutions",
//     description:
//       "Develop scalable business applications that support organizational processes and evolving requirements.",
//     icon: "enterprise",
//   },
// ];

// const businessBenefits = [
//   {
//     number: "01",
//     title: "Connected Operations",
//     description:
//       "Bring important business records and activities into a more coordinated application environment.",
//   },
//   {
//     number: "02",
//     title: "Greater Visibility",
//     description:
//       "Use centralized records, dashboards and reports to understand business activity more clearly.",
//   },
//   {
//     number: "03",
//     title: "Improved Efficiency",
//     description:
//       "Organize everyday workflows and reduce the effort involved in managing disconnected records.",
//   },
//   {
//     number: "04",
//     title: "Informed Decisions",
//     description:
//       "Access timely business information to support operational planning and management decisions.",
//   },
// ];

// function ApplicationIcon({ type, size = 28 }) {
//   const common = {
//     fill: "none",
//     stroke: "currentColor",
//     strokeWidth: 1.65,
//     strokeLinecap: "round",
//     strokeLinejoin: "round",
//   };

//   const icons = {
//     code: (
//       <>
//         <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
//       </>
//     ),
//     settings: (
//       <>
//         <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
//         <path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-3l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.5-2.6 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.5-2.6 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h3l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.5 2.6-1.4 1.1a7 7 0 0 1 0 1.9Z" />
//       </>
//     ),
//     integration: (
//       <>
//         <rect x="3" y="4" width="7" height="6" rx="1.5" />
//         <rect x="14" y="14" width="7" height="6" rx="1.5" />
//         <path d="M10 7h4a3 3 0 0 1 3 3v4M14 17h-4a3 3 0 0 1-3-3v-4" />
//       </>
//     ),
//     refresh: (
//       <>
//         <path d="M20 7v5h-5M4 17v-5h5" />
//         <path d="M5.6 9a7 7 0 0 1 11.8-2L20 12M4 12l2.6 5a7 7 0 0 0 11.8-2" />
//       </>
//     ),
//     erp: (
//       <>
//         <rect x="3" y="3" width="8" height="8" rx="1.5" />
//         <rect x="13" y="3" width="8" height="5" rx="1.5" />
//         <rect x="13" y="10" width="8" height="11" rx="1.5" />
//         <rect x="3" y="13" width="8" height="8" rx="1.5" />
//       </>
//     ),
//     enterprise: (
//       <>
//         <path d="M4 21V5l8-3 8 3v16M2 21h20" />
//         <path d="M8 8h1M15 8h1M8 12h1M15 12h1M8 16h1M15 16h1M11 21v-3h2v3" />
//       </>
//     ),
//   };

//   return (
//     <svg
//       width={size}
//       height={size}
//       viewBox="0 0 24 24"
//       aria-hidden="true"
//       {...common}
//     >
//       {icons[type]}
//     </svg>
//   );
// }

// function ProductDashboard({ type }) {
//   const isAutomobile = type === "automobile";

//   return (
//     <div className={`application-dashboard ${isAutomobile ? "dashboard-automobile" : "dashboard-inventory"}`}>
//       <div className="dashboard-window">
//         <div className="dashboard-topbar">
//           <div className="dashboard-brand">
//             <span className="dashboard-brand-mark">P</span>
//             <div>
//               <strong>{isAutomobile ? "AutoManage" : "StockManage"}</strong>
//               <small>BUSINESS MANAGEMENT</small>
//             </div>
//           </div>
//           <div className="dashboard-topbar-actions">
//             <span />
//             <span />
//             <b>AD</b>
//           </div>
//         </div>

//         <div className="dashboard-body">
//           <aside className="dashboard-sidebar">
//             <span className="sidebar-active" />
//             <span />
//             <span />
//             <span />
//             <span />
//             <span />
//           </aside>

//           <div className="dashboard-content">
//             <div className="dashboard-heading">
//               <div>
//                 <small>OVERVIEW / DASHBOARD</small>
//                 <strong>{isAutomobile ? "Dealership Overview" : "Inventory Overview"}</strong>
//               </div>
//               <span>•••</span>
//             </div>

//             <div className="dashboard-stats">
//               <div>
//                 <small>{isAutomobile ? "TOTAL VEHICLES" : "TOTAL PRODUCTS"}</small>
//                 <strong>{isAutomobile ? "248" : "1,840"}</strong>
//                 <i>+12.8%</i>
//               </div>
//               <div>
//                 <small>{isAutomobile ? "ACTIVE BOOKINGS" : "STOCK MOVEMENT"}</small>
//                 <strong>{isAutomobile ? "36" : "126"}</strong>
//                 <i>+8.4%</i>
//               </div>
//               <div>
//                 <small>{isAutomobile ? "CUSTOMERS" : "ORDERS"}</small>
//                 <strong>{isAutomobile ? "1,206" : "394"}</strong>
//                 <i>+5.2%</i>
//               </div>
//             </div>

//             <div className="dashboard-chart">
//               <div className="dashboard-chart-heading">
//                 <strong>{isAutomobile ? "Business Performance" : "Inventory Activity"}</strong>
//                 <small>LAST 6 MONTHS</small>
//               </div>
//               <div className="dashboard-chart-bars">
//                 {[36, 54, 43, 70, 59, 83, 66, 92, 74, 100, 82, 94].map((height, index) => (
//                   <span key={index} style={{ height: `${height}%` }} />
//                 ))}
//               </div>
//               <div className="dashboard-chart-labels">
//                 <span>JAN</span><span>FEB</span><span>MAR</span>
//                 <span>APR</span><span>MAY</span><span>JUN</span>
//               </div>
//             </div>

//             <div className="dashboard-bottom">
//               <div>
//                 <strong>{isAutomobile ? "Recent Bookings" : "Recent Transactions"}</strong>
//                 <span />
//                 <span />
//                 <span />
//               </div>
//               <div>
//                 <strong>{isAutomobile ? "Vehicle Status" : "Stock Summary"}</strong>
//                 <div className="dashboard-donut"><span /></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="dashboard-float dashboard-float-one">
//         <span className="dashboard-float-check">✓</span>
//         <div>
//           <strong>{isAutomobile ? "Booking Confirmed" : "Stock Updated"}</strong>
//           <small>System activity recorded</small>
//         </div>
//       </div>

//       <div className="dashboard-float dashboard-float-two">
//         <span className="dashboard-float-symbol">↗</span>
//         <div>
//           <strong>Live Insights</strong>
//           <small>Business visibility</small>
//         </div>
//       </div>
//     </div>
//   );
// }

// function BusinessApplications() {
//   return (
//     <div className="business-applications-page">

//       {/* HERO */}
//       <section className="ba-hero">
//         <div className="ba-hero-background" />
//         <div className="ba-hero-overlay" />
//         <div className="ba-hero-grid" />

//         <div className="ba-container ba-hero-layout">
//           <div className="ba-hero-content">
//             <div className="ba-eyebrow ba-eyebrow-light">
//               <span />
//               BUSINESS APPLICATION SOLUTIONS
//             </div>

//             <h1>
//               Smarter Applications.
//               <span> Better-Connected Businesses.</span>
//             </h1>

//             <p>
//               Turn everyday business processes into connected, manageable
//               workflows. PAKNS delivers business application solutions,
//               custom .NET development and ERP services designed around the
//               way your organization works.
//             </p>

//             <div className="ba-hero-actions">
//               <a href="#our-solutions" className="ba-button-primary">
//                 Explore Our Solutions <span>↗</span>
//               </a>

//               <Link to="/contact" className="ba-button-outline">
//                 Discuss Your Requirements
//               </Link>
//             </div>

//             <div className="ba-hero-trust">
//               <span>APPLICATION DEVELOPMENT</span>
//               <i />
//               <span>BUSINESS AUTOMATION</span>
//               <i />
//               <span>ERP SOLUTIONS</span>
//             </div>
//           </div>
//         </div>

//         <div className="ba-hero-bottom">
//           <div className="ba-container">
//             <span>PAKNS / BUSINESS APPLICATIONS</span>
//             <span>SOFTWARE THAT SUPPORTS YOUR BUSINESS</span>
//           </div>
//         </div>
//       </section>



//       {/* INTRO */}
//       <section className="ba-intro">
//         <div className="ba-intro-decoration" />

//         <div className="ba-container">
//           <div className="ba-intro-layout">

//             {/* LEFT: EDITORIAL HEADING */}
//             <div className="ba-intro-heading">
//               <div className="ba-eyebrow">
//                 <span />
//                 APPLICATIONS BUILT AROUND YOUR BUSINESS
//               </div>

//               <div className="ba-intro-heading-meta">
//                 <span>01 / BUSINESS APPLICATIONS</span>
//                 <span className="ba-intro-meta-line" />
//               </div>

//               <h2>
//                 Bring Your Business Processes
//                 <span> Together in One Place.</span>
//               </h2>

//               <div className="ba-intro-heading-bottom">
//                 <span className="ba-intro-heading-mark" />
//                 <span>CONNECTED SYSTEMS. SMARTER OPERATIONS.</span>
//               </div>
//             </div>

//             {/* RIGHT: INTRODUCTION COPY */}
//             <div className="ba-intro-copy">

//               <div className="ba-intro-lead-wrap">
//                 <span className="ba-intro-quote">“</span>
//                 <p className="ba-intro-lead">
//                   The right business application does more than store information.
//                   It helps your people work smarter, your processes run more
//                   smoothly and your management gain better visibility.
//                 </p>
//               </div>

//               <p>
//                 Pakistan Network Solutions (PAKNS) provides business application
//                 services to support organizations in their digital
//                 transformation journey. Our expertise includes Microsoft
//                 .NET-based application development, customization and
//                 integration, enterprise applications, legacy-system
//                 modernization and ERP implementation.
//               </p>

//               <p>
//                 We also provide ongoing application support to help organizations
//                 streamline operations, improve efficiency and gain better
//                 visibility into their business processes.
//               </p>

//             </div>
//           </div>

//           {/* CAPABILITIES STRIP */}
//           <div className="ba-intro-capabilities">
//             <div className="ba-intro-capability">
//               <span>01</span>
//               <div>
//                 <strong>Application Development</strong>
//                 <small>Solutions built around your workflows</small>
//               </div>
//               <i>↗</i>
//             </div>

//             <div className="ba-intro-capability">
//               <span>02</span>
//               <div>
//                 <strong>System Integration</strong>
//                 <small>Connected business operations</small>
//               </div>
//               <i>↗</i>
//             </div>

//             <div className="ba-intro-capability">
//               <span>03</span>
//               <div>
//                 <strong>Modernization & ERP</strong>
//                 <small>Technology that evolves with you</small>
//               </div>
//               <i>↗</i>
//             </div>
//           </div>

//         </div>
//       </section>


//       {/* SOLUTIONS INTRO */}
//       <section className="ba-solutions" id="our-solutions">
//         <div className="ba-container">
//           <div className="ba-section-heading">
//             <div>
//               <div className="ba-eyebrow">
//                 <span />
//                 OUR BUSINESS APPLICATIONS
//               </div>
//               <h2>
//                 Purpose-Built Solutions.
//                 <span> Practical Business Control.</span>
//               </h2>
//             </div>
//             <p>
//               From automobile dealerships to growing businesses managing
//               inventory and daily operations, our applications help bring
//               essential business activities into a more organized environment.
//             </p>
//           </div>

//           {/* AUTOMOBILE MANAGEMENT SYSTEM */}
//           <article className="ba-product ba-product-automobile">
//             {/* <div className="ba-product-visual">
//               <div className="ba-product-visual-top">
//                 <span>01 / BUSINESS APPLICATION</span>
//                 <span>AMS</span>
//               </div>
//               <ProductDashboard type="automobile" />
//               <div className="ba-product-visual-bottom">
//                 AUTOMOBILE MANAGEMENT SYSTEM
//               </div>
//             </div> */}

//             <div
//               className="ba-product-visual ba-product-visual-ams"
//               style={{ "--ba-product-photo": "url('/images/ams-solution.jfif')" }}
//             >
//               <div className="ba-product-photo" />
//               <div className="ba-product-photo-overlay" />

//               <div className="ba-product-visual-top">
//                 <span>01 / BUSINESS APPLICATION</span>
//                 <span>AMS</span>
//               </div>

//               <div className="ba-product-visual-caption">
//                 <span>DEALERSHIP OPERATIONS</span>
//                 <strong>Every Detail. One Connected Platform.</strong>
//               </div>

//               <div className="ba-product-dashboard-wrap">
//                 <ProductDashboard type="automobile" />
//               </div>

//               <div className="ba-product-visual-bottom">
//                 AUTOMOBILE MANAGEMENT SYSTEM
//               </div>
//             </div>


//             <div className="ba-product-content">
//               <div className="ba-product-tag">
//                 <span>01</span>
//                 AUTOMOTIVE BUSINESS SOLUTION
//               </div>
//               <h3>
//                 Automobile Management
//                 <span> System (AMS)</span>
//               </h3>
//               <p className="ba-product-lead">
//                 A comprehensive management solution designed for automobile
//                 dealerships and the automotive sales environment.
//               </p>
//               <p>
//                 Built on Microsoft .NET, the Automobile Management System
//                 brings essential dealership activities into one platform.
//                 From vehicle inventory and customer bookings to payments,
//                 documentation and account management, AMS helps organize
//                 day-to-day dealership operations.
//               </p>

//               <div className="ba-product-feature-heading">
//                 <span>CORE CAPABILITIES</span>
//                 <i />
//               </div>

//               <div className="ba-feature-grid">
//                 {automobileFeatures.map((feature) => (
//                   <div className="ba-feature-item" key={feature.number}>
//                     <span>{feature.number}</span>
//                     <div>
//                       <h4>{feature.title}</h4>
//                       <p>{feature.description}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div className="ba-product-extra">
//                 <strong>Designed for connected dealership operations</strong>
//                 <p>
//                   AMS also supports seamless integration with existing systems,
//                   customizable dashboards, automated workflows, detailed
//                   analytics and real-time reporting.
//                 </p>
//               </div>

//               <Link to="/contact" className="ba-product-link">
//                 Enquire About AMS <span>↗</span>
//               </Link>
//             </div>
//           </article>

//           {/* INVENTORY MANAGEMENT SYSTEM */}
//           <article className="ba-product ba-product-inventory">
//             <div className="ba-product-content">
//               <div className="ba-product-tag">
//                 <span>02</span>
//                 BUSINESS OPERATIONS SOLUTION
//               </div>
//               <h3>
//                 Inventory Management
//                 <span> System (IMS)</span>
//               </h3>
//               <p className="ba-product-lead">
//                 A practical business management solution for small and
//                 medium-sized businesses looking for better control over
//                 inventory and everyday operations.
//               </p>
//               <p>
//                 The Inventory Management System helps businesses manage stock
//                 movement, expenses, quotations, HR records and accounts. It
//                 also maintains records of sales, purchases, discounts,
//                 promotions and taxes, giving business owners a more organized
//                 view of their operations.
//               </p>

//               <div className="ba-product-feature-heading">
//                 <span>CORE CAPABILITIES</span>
//                 <i />
//               </div>

//               <div className="ba-feature-grid">
//                 {inventoryFeatures.map((feature) => (
//                   <div className="ba-feature-item" key={feature.number}>
//                     <span>{feature.number}</span>
//                     <div>
//                       <h4>{feature.title}</h4>
//                       <p>{feature.description}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div className="ba-product-extra">
//                 <strong>Visibility across your inventory network</strong>
//                 <p>
//                   IMS includes inventory forecasting, multi-location
//                   management, synchronized inventory data, real-time updates
//                   and comprehensive reporting to support more informed
//                   business decisions.
//                 </p>
//               </div>

//               <Link to="/contact" className="ba-product-link">
//                 Enquire About IMS <span>↗</span>
//               </Link>
//             </div>

//             {/* <div className="ba-product-visual ba-product-visual-inventory">
//               <div className="ba-product-visual-top">
//                 <span>02 / BUSINESS APPLICATION</span>
//                 <span>IMS</span>
//               </div>
//               <ProductDashboard type="inventory" />
//               <div className="ba-product-visual-bottom">
//                 INVENTORY MANAGEMENT SYSTEM
//               </div>
//             </div> */}

//             <div
//               className="ba-product-visual ba-product-visual-inventory"
//               style={{ "--ba-product-photo": "url('/images/ims-solution.webp')" }}
//             >
//               <div className="ba-product-photo" />
//               <div className="ba-product-photo-overlay" />

//               <div className="ba-product-visual-top">
//                 <span>02 / BUSINESS APPLICATION</span>
//                 <span>IMS</span>
//               </div>

//               <div className="ba-product-visual-caption">
//                 <span>INVENTORY & OPERATIONS</span>
//                 <strong>Complete Visibility. Better Control.</strong>
//               </div>

//               <div className="ba-product-dashboard-wrap">
//                 <ProductDashboard type="inventory" />
//               </div>

//               <div className="ba-product-visual-bottom">
//                 INVENTORY MANAGEMENT SYSTEM
//               </div>
//             </div>

//           </article>
//         </div>
//       </section>


//       <section className="ba-capabilities">
//         <div className="ba-capabilities-photo" />
//         <div className="ba-capabilities-bg-grid" />
//         <div className="ba-capabilities-glow" />

//         <div className="ba-container">

//           {/* SECTION HEADING */}
//           <div className="ba-capabilities-heading">
//             <div className="ba-capabilities-heading-main">
//               <div className="ba-eyebrow ba-eyebrow-light">
//                 <span />
//                 BEYOND READY-MADE SOFTWARE
//               </div>

//               <div className="ba-capabilities-heading-meta">
//                 <span>03 / OUR CAPABILITIES</span>
//                 <span />
//                 <span>BUILT AROUND YOUR BUSINESS</span>
//               </div>

//               <h2>
//                 Applications That Adapt
//                 <span> to the Way You Work.</span>
//               </h2>

//               <div className="ba-capabilities-heading-bottom">
//                 <span />
//                 <strong>FLEXIBLE TECHNOLOGY. CONNECTED OPERATIONS.</strong>
//               </div>
//             </div>

//             <div className="ba-capabilities-heading-copy">
//               <div className="ba-capabilities-copy-mark">01</div>
//               <p>
//                 Every organization has its own processes and technology
//                 requirements. Our application services help you build, adapt
//                 and connect systems around your operational needs.
//               </p>
//               <p>
//                 From developing new applications to modernizing existing
//                 platforms, we focus on solutions that support the way your
//                 business actually works.
//               </p>
//             </div>
//           </div>

//           {/* CAPABILITY SHOWCASE */}
//           <div className="ba-capabilities-showcase">

//             <div className="ba-capabilities-visual">
//               <div className="ba-capabilities-visual-orbit orbit-one" />
//               <div className="ba-capabilities-visual-orbit orbit-two" />

//               <div className="ba-capabilities-visual-label">
//                 <span className="ba-capabilities-live-dot" />
//                 CONNECTED BUSINESS ENVIRONMENT
//               </div>

//               <div className="ba-capabilities-core">
//                 <div className="ba-capabilities-core-inner">
//                   <svg viewBox="0 0 100 100" fill="none">
//                     <rect x="17" y="18" width="66" height="64" rx="10"
//                       stroke="currentColor" strokeWidth="2.5" />
//                     <path d="M17 36H83" stroke="currentColor" strokeWidth="2.5" />
//                     <circle cx="28" cy="27" r="2" fill="currentColor" />
//                     <circle cx="36" cy="27" r="2" fill="currentColor" />
//                     <path d="M34 51H66M34 62H58M34 72H50"
//                       stroke="currentColor" strokeWidth="3"
//                       strokeLinecap="round" />
//                   </svg>
//                 </div>
//                 <strong>BUSINESS</strong>
//                 <strong>APPLICATIONS</strong>
//               </div>

//               <div className="ba-capabilities-node node-development">
//                 <span>01</span>
//                 <ApplicationIcon type={platformCapabilities[0]?.icon} />
//                 <small>DEVELOP</small>
//               </div>

//               <div className="ba-capabilities-node node-integration">
//                 <span>02</span>
//                 <ApplicationIcon type={platformCapabilities[1]?.icon} />
//                 <small>INTEGRATE</small>
//               </div>

//               <div className="ba-capabilities-node node-modernization">
//                 <span>03</span>
//                 <ApplicationIcon type={platformCapabilities[2]?.icon} />
//                 <small>MODERNIZE</small>
//               </div>

//               <div className="ba-capabilities-node node-support">
//                 <span>04</span>
//                 <ApplicationIcon type={platformCapabilities[3]?.icon} />
//                 <small>SUPPORT</small>
//               </div>

//               <div className="ba-capabilities-visual-footer">
//                 <span>ONE PLATFORM</span>
//                 <i />
//                 <span>CONNECTED PROCESSES</span>
//                 <i />
//                 <span>BETTER CONTROL</span>
//               </div>
//             </div>

//             {/* CAPABILITY LIST */}
//             <div className="ba-capability-list">
//               {platformCapabilities.map((item) => (
//                 <article className="ba-capability-item" key={item.number}>
//                   <div className="ba-capability-number">
//                     {item.number}
//                   </div>

//                   <div className="ba-capability-icon">
//                     <ApplicationIcon type={item.icon} />
//                   </div>

//                   <div className="ba-capability-info">
//                     <h3>{item.title}</h3>
//                     <p>{item.description}</p>
//                   </div>

//                   <div className="ba-capability-arrow">↗</div>
//                 </article>
//               ))}
//             </div>

//           </div>

//           {/* BOTTOM STATEMENT */}
//           <div className="ba-capabilities-footer">
//             <div>
//               <span className="ba-capabilities-footer-line" />
//               <span>THE RIGHT TECHNOLOGY SHOULD FIT YOUR BUSINESS</span>
//             </div>
//             <strong>
//               Your Processes. Your Requirements. <span>One Smarter Approach.</span>
//             </strong>
//           </div>

//         </div>
//       </section>


//       {/* BUSINESS VALUE */}
//       <section className="ba-benefits">
//         <div className="ba-container ba-benefits-layout">
//           <div className="ba-benefits-intro">
//             <div className="ba-eyebrow">
//               <span />
//               THE BUSINESS VALUE
//             </div>
//             <h2>
//               Better Systems.
//               <span> More Informed Operations.</span>
//             </h2>
//             <p>
//               When business information and workflows are better organized,
//               teams can spend less time managing disconnected records and
//               more time focusing on the work that matters.
//             </p>
//             <Link to="/contact" className="ba-text-link">
//               Find the Right Solution <span>↗</span>
//             </Link>
//           </div>

//           <div className="ba-benefit-list">
//             {businessBenefits.map((benefit) => (
//               <article className="ba-benefit-item" key={benefit.number}>
//                 <span>{benefit.number}</span>
//                 <div>
//                   <h3>{benefit.title}</h3>
//                   <p>{benefit.description}</p>
//                 </div>
//                 <i>↗</i>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* WHY PAKNS */}
//       {/* <section className="ba-why">
//         <div className="ba-container ba-why-layout">
//           <div>
//             <div className="ba-eyebrow ba-eyebrow-light">
//               <span />
//               WHY PAKNS
//             </div>
//             <h2>
//               Technology Expertise.
//               <span> Business-Focused Delivery.</span>
//             </h2>
//             <p>
//               We believe the right application should support the people and
//               processes behind your business. Our team is committed to
//               delivering reliable, cost-effective solutions with a focus on
//               quality and timely execution.
//             </p>
//           </div>

//           <div className="ba-why-points">
//             <div>
//               <span>01</span>
//               <section>
//                 <h3>Professional Expertise</h3>
//                 <p>
//                   Application and technology knowledge focused on practical
//                   organizational requirements.
//                 </p>
//               </section>
//             </div>
//             <div>
//               <span>02</span>
//               <section>
//                 <h3>Solutions That Fit</h3>
//                 <p>
//                   Application development, customization and integration
//                   aligned with your business processes.
//                 </p>
//               </section>
//             </div>
//             <div>
//               <span>03</span>
//               <section>
//                 <h3>Cost-Effective Approach</h3>
//                 <p>
//                   Solutions designed to address business needs while
//                   considering available resources.
//                 </p>
//               </section>
//             </div>
//             <div>
//               <span>04</span>
//               <section>
//                 <h3>Quality & Timeliness</h3>
//                 <p>
//                   A commitment to dependable delivery and ongoing support.
//                 </p>
//               </section>
//             </div>
//           </div>
//         </div>
//       </section> */}

//       {/* CTA */}
//       <HomeCTA
//         eyebrow="LET'S BUILD A SMARTER BUSINESS"
//         title="The Right Application Can Change How Your Business Works."
//         description="Whether you need an automobile management solution, better inventory control or a custom business application, let's explore the right solution for your organization."
//         primaryText="Discuss Your Application Needs"
//         primaryHref="/contact"
//         secondaryText="Explore Our Services"
//         secondaryHref="/services"
//       />
//     </div>
//   );
// }

// export default BusinessApplications;
