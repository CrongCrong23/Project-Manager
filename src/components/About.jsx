import React, { useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const About = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="py-24 bg-surface" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div 
          className="flex flex-col lg:flex-row gap-16 lg:gap-24"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {/* Left Column - 40% */}
          <div className="w-full lg:w-[40%] flex flex-col gap-8">
            <motion.div variants={itemVariants} className="relative aspect-[3/4] w-full max-w-sm mx-auto lg:mx-0">
              <img 
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600&h=800" 
                alt="Elara Vance Portrait" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
              />
            </motion.div>
            
            <motion.div variants={itemVariants} className="bg-background border border-border p-6 rounded">
              <h3 className="font-mono text-xs text-muted mb-3 uppercase tracking-wider">Open To:</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Remote', 'Hybrid', 'Contract', 'Full-time'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-highlight text-accent rounded-full text-xs font-body font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              
              <h3 className="font-mono text-xs text-muted mb-3 uppercase tracking-wider">Certifications:</h3>
              <div className="flex flex-col gap-2">
                {['PMP', 'SAFe 5.0', 'Six Sigma Green Belt', 'PRINCE2'].map(cert => (
                  <div key={cert} className="flex items-center gap-2 text-sm font-body font-medium text-primary">
                    <span className="w-1.5 h-1.5 bg-accent/50 rounded-full"></span>
                    {cert}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - 60% */}
          <div className="w-full lg:w-[60%] flex flex-col justify-center">
            <motion.div variants={itemVariants}>
              <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-4 block">
                About Elara
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
                A Decade of Delivering the Impossible, on Schedule.
              </h2>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6 font-body text-muted leading-relaxed">
              <p>
                I started my career as a business analyst at Deloitte, where I quickly learned that the best strategies in the world mean nothing without relentless execution. After moving through McKinsey Digital, I realized my true strength wasn't just in planning—it was in rescuing troubled projects and bringing order to chaotic environments.
              </p>
              <p>
                As an independent consultant, I specialize in large-scale digital transformations and Agile coaching for Fortune 500 companies. I believe in people-first leadership, data-driven decisions, and communication above all else. A project plan is only as good as the team's willingness to follow it.
              </p>
              
              <blockquote className="border-l-2 border-accent pl-6 py-2 my-8">
                <p className="font-subheading italic text-xl text-primary leading-snug">
                  "I've never missed a deadline — not because I'm lucky, but because I plan for the moments when luck runs out."
                </p>
              </blockquote>
              
              <p>
                Whether it's an enterprise CRM migration, a complete product replatforming, or turning around a failing initiative, I provide the structure, governance, and leadership needed to cross the finish line.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-10">
              <a href="#contact" className="inline-flex items-center gap-2 text-accent font-medium hover:text-primary transition-colors interactive group">
                Let's discuss your next project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
