import React from 'react';
import { motion } from 'framer-motion';
import { Download, CheckCircle2 } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-background flex flex-col justify-center">
      <div className="container mx-auto px-6 h-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Left Side Content */}
          <div className="w-full lg:w-1/2 z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-6 block">
                Senior Project Manager / Agile Coach
              </span>
              <h1 className="font-display text-5xl md:text-7xl lg:text-[80px] leading-[1.1] font-bold text-primary mb-6">
                Turning<br />Complex<br />Problems<br />Into<br />Delivered<br />Results.
              </h1>
              <p className="font-body font-light text-muted text-base md:text-lg mb-10 max-w-lg">
                PMP Certified · 10+ Years · Fortune 500 Experience · New York City
              </p>
              
              <div className="flex flex-wrap items-center gap-4 mb-12">
                <a href="#case-studies" className="bg-accent text-white px-8 py-3.5 rounded text-sm font-medium hover-lift interactive shadow-sm">
                  View Case Studies
                </a>
                <a href="/elara-vance-cv.pdf" target="_blank" className="border border-accent text-accent px-8 py-3.5 rounded text-sm font-medium flex items-center gap-2 hover:bg-accent/5 transition-colors interactive">
                  <Download size={16} />
                  Download CV
                </a>
              </div>
              
              <div className="flex flex-wrap items-center gap-6">
                {['PMP Certified', 'SAFe Agile', 'Six Sigma'].map((cert) => (
                  <div key={cert} className="flex items-center gap-2 font-body text-xs text-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    {cert}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Side Image & Widget */}
          <div className="w-full lg:w-1/2 relative h-[500px] lg:h-[700px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute inset-0 bg-highlight bg-dot-pattern rounded-lg -z-10 transform translate-x-6 translate-y-6"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative h-full w-full rounded shadow-xl overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800&h=1000" 
                alt="Elara Vance - Senior Project Manager" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-primary/5 mix-blend-multiply"></div>
            </motion.div>

            {/* Floating Widget */}
            <motion.div
              initial={{ opacity: 0, y: 20, x: -20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute bottom-10 -left-6 lg:-left-12 bg-surface p-5 rounded shadow-lg border border-border max-w-[240px] z-20"
            >
              <div className="font-mono text-[10px] text-muted mb-1 uppercase tracking-wider">Latest Project</div>
              <div className="font-display font-bold text-primary text-lg mb-2">Platform Migration</div>
              <div className="flex items-start gap-2 text-xs font-body text-accent">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
                <span>Delivered on time<br/>$2.4M saved</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
