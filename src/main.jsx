import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Home from './Home.jsx'
import Contents from './Contents.jsx'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import About from './About.jsx'
import Contacts from './Contacts.jsx'
import Bookings from './Bookings.jsx'



createRoot(document.getElementById('root')).render(
  
    <BrowserRouter>
    <Header/>
    <main style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/Home" element={<Home/>} />
          <Route path="/About" element={<About/>} />
          <Route path="/Contacts" element={<Contacts/>} />
          <Route path="/Bookings" element={<Bookings/>} />
  
        </Routes>
      </main>
     
    <Footer/>
  
  </BrowserRouter>

  )   