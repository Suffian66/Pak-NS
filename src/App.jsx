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


import Home from './Pages/Home'
import About from './Pages/About'
import MainLayout from './components/Layout'
import Contact from './Pages/Contact'
import Consultancy from './Pages/Services/Consultancy'
import BusinessApplications from './Pages/Services/Business'
import ITInfrastructure from './Pages/Services/Infrastructure'
import ProfessionalTraining from './Pages/Services/Training'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/services/resilience-programs"
            element={<Consultancy />}
          />
          <Route
            path="/services/business-applications"
            element={<BusinessApplications />}
          />
          <Route
            path="/services/infrastructure"
            element={<ITInfrastructure />}
          />
          <Route
            path="/services/professional-training"
            element={<ProfessionalTraining />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
