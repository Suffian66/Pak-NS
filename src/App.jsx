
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

import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Home from './Pages/Home'
import About from './Pages/About'
import MainLayout from './components/Layout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
