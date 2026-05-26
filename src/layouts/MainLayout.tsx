import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#fbf6ec]">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}
