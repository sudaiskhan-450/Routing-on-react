import React from 'react'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Contact from './Pages/Contact'
import { Route, Routes } from 'react-router-dom'
import About from './Pages/About'
import NotFound from './Pages/NotFound'

const App = () => {
  return (
    <div className='h-screen items-center bg-black text-white'>
      <Navbar />
      
      <Routes >
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='*' element={<NotFound/>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
