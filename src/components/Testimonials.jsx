import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle2, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Elara didn't just manage the project. She managed the politics, the people, and the pressure — and delivered something we didn't think was possible in the timeframe.",
    name: "Michael Chang",
    title: "CTO",
    company: "Fortune 500 Bank"
  },
  {
    id: 2,
    quote: "She walked into chaos and left behind a machine. Our engineering team still uses the systems she put in place.",
    name: "Sarah Jenkins",
    title: "CEO",
    company: "Series D Startup"
  },
  {
    id: 3,
    quote: "The most impressive thing wasn't the delivery. It was that everyone — clinical staff, IT, executives — felt heard throughout.",
    name: "Dr. Robert Aris",
    title: "VP of Operations",
    company: "National Healthcare Network"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-surface border-y border-border">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-4 block">
            Client Voices
          </span>
          <h2 className="font-subheading text-4xl text-primary italic">
            What Leaders Say
          </h2>
        </div>

        <div className="relative">
          <div className="overflow-hidden min-h-[300px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full text-center px-4 md:px-12"
              >
                <div className="flex justify-center gap-1 mb-6 text-accent-secondary">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={20} fill="currentColor" />
                  ))}
                </div>
                
                <blockquote className="font-subheading italic text-2xl md:text-3xl text-primary leading-relaxed mb-8">
                  "{testimonials[currentIndex].quote}"
                </blockquote>
                
                <div className="flex flex-col items-center">
                  <div className="font-body font-medium text-lg text-primary mb-1">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="font-mono text-xs text-muted uppercase tracking-wider mb-3">
                    {testimonials[currentIndex].title}, {testimonials[currentIndex].company}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-body text-accent bg-highlight px-2 py-1 rounded">
                    <CheckCircle2 size={12} />
                    Verified on LinkedIn
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={prev}
              className="p-3 border border-border rounded-full hover:border-accent hover:text-accent transition-colors interactive bg-surface"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={next}
              className="p-3 border border-border rounded-full hover:border-accent hover:text-accent transition-colors interactive bg-surface"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
