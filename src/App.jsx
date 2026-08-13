import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Menu from './pages/Menu'
import Experience from './pages/Experience'
import WineCellar from './pages/WineCellar'
import Reservations from './pages/Reservations'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <BrowserRouter>
     <Navbar />
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/wine-cellar" element={<WineCellar />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/contact" element={<Contact />} />
        
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App