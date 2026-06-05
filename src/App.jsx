import React from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Tomorrow from './components/Tomorrow'
import Progress from './components/Progress'
import Offerings from './components/Offerings'
import Testimonials from './components/Testimonials'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Tomorrow />
        <Progress />
        <Offerings />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
