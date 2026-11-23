
import { Outlet } from 'react-router-dom'
import TopBar from './Topbar'
import Header from './Header'
import Footer from './Footer'


function MainLayout() {
  return (
    <>
      <TopBar />
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  )
}

export default MainLayout
