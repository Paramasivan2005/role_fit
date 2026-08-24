import React from 'react'
import Navbar from "../components/Navbar"
import Home from '../components/LandingPageComponents/Home'
import Working from "../components/LandingPageComponents/Working"
import Features from '../components/LandingPageComponents/Features'
import Pricing from '../components/LandingPageComponents/Pricing'
import Footer from '../components/LandingPageComponents/Footer'

const LandingPage = () => {
  return (
    <div>
        <Navbar />
        <Home />
        <Working />
        <Features />
        <Pricing />
        <Footer />
    </div>
  )
}

export default LandingPage