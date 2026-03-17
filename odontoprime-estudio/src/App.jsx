import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Differentiators from './components/Differentiators';
import About from './components/About';
import Specialties from './components/Specialties';
import ParallaxDivider from './components/ParallaxDivider';
import Technology from './components/Technology';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FloatingElements from './components/FloatingElements';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const appRef = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Global scroll animations setup if needed
    }, appRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={appRef} className="relative w-full overflow-hidden bg-off-white text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Differentiators />
        <About />
        <Specialties />
        <ParallaxDivider />
        <Technology />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <FloatingElements />
    </div>
  );
}

export default App;
