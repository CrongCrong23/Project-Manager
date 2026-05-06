import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';


import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import CaseStudies from './components/CaseStudies';
import Timeline from './components/Timeline';
import Methodologies from './components/Methodologies';
import Tools from './components/Tools';
import Services from './components/Services';
import Metrics from './components/Metrics';
import Testimonials from './components/Testimonials';
import Insights from './components/Insights';
import Credentials from './components/Credentials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      {loading ? (
        <Preloader onComplete={() => setLoading(false)} />
      ) : (
        <div className="relative w-full overflow-hidden">
          {/* Top Progress Bar */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-[3px] bg-accent z-[999] origin-left"
            style={{ scaleX }}
          />

          <Navbar />

          <main>
            <Hero />
            <Marquee />
            <About />
            <Skills />

            <CaseStudies />
            <Timeline />
            <Methodologies />
            <Tools />
            <Services />
            <Metrics />
            <Testimonials />
            <Insights />
            <Credentials />
            <FAQ />
            <Contact />
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
