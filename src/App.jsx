import './index.css'
import './Styles/Hero.css'
import './Styles/Header.css'
import './Styles/Footer.css'
import './Styles/Overview.css'
import './Styles/OurServices.css'
import './Styles/WhyChooseUs.css'
import './Styles/Team.css'
import './Styles/PECB.css'
import './Styles/CTA.css'
import './Styles/About.css'
import './Styles/Contact.css'
import './Styles/Consultancy.css'
import './Styles/Business.css'
import './Styles/Infrastructure.css'
import './Styles/Training.css'
import './Styles/CISO.css'
import './Styles/Awareness.css'
import './Styles/WhyPak.css'
import './Styles/Leadership.css'

import Home from './Pages/Home'
import MainLayout from './components/Layout'
import Contact from './Pages/Company/Contact'
// import BusinessApplications from './Pages/Services/Business'
import ITInfrastructure from './Pages/Services/Infrastructure'
import ProfessionalTraining from './Pages/Training/Training'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AwarenessSessions from './Pages/Training/Awareness'
import WhyPakNS from './Pages/Company/WhyPakNS'
import Leadership from './Pages/Company/Leadership'
import Consultancy from './Pages/Services/Consultancy'
import About from './Pages/Company/About'
import VCISOSecurityPrograms from './Pages/Services/CISO'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/why-pakns" element={<WhyPakNS />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route
            path="/services/resilience-programs"
            element={<Consultancy />}
          />
          {/* <Route
            path="/services/business-applications"
            element={<BusinessApplications />}
          /> */}
          <Route
            path="/services/infrastructure"
            element={<ITInfrastructure />}
          />
          <Route
            path="/services/ciso"
            element={<VCISOSecurityPrograms />}
          />
          <Route
            path="/professional-training"
            element={<ProfessionalTraining />}
          />
          <Route
            path="/awareness-sessions"
            element={<AwarenessSessions />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
