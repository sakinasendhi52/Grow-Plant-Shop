import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Types from './components/Types'
import FeaturedProducts from './components/FeaturedProducts'
import Story from './components/Story'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <Header/>
      <Hero/>
      <About/>
      <Story/>
      <Types/>
      <FeaturedProducts/>
      <Testimonials/>
      <Footer/>
    </>
  )
}

export default App