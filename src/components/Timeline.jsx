import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const timelineEvents = [
  {
    year: "2014",
    role: "Business Analyst",
    company: "Deloitte NYC",
    desc: "Analyzed requirements for complex enterprise deployments."
  },
  {
    year: "2016",
    role: "Project Manager",
    company: "McKinsey Digital",
    desc: "Led digital strategy implementation for Fortune 500 clients."
  },
  {
    year: "2018",
    role: "Senior PM",
    company: "IBM Global Services",
    desc: "Directed hybrid cloud migration projects with multi-million dollar budgets."
  },
  {
    year: "2020",
    role: "Program Director",
    company: "JP Morgan Chase",
    desc: "Spearheaded digital transformation initiatives across banking divisions."
  },
  {
    year: "2022",
    role: "Independent Consultant",
    company: "Vance Strategy Group",
    desc: "Launched boutique consultancy for project recovery and agile coaching."
  },
  {
    year: "2024",
    role: "Fractional CPO & Program Lead",
    company: "Current",
    desc: "Managing 3 concurrent enterprise programs."
  }
];

const Timeline = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-4 block">
            Career Timeline
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-primary">
            Ten Years. Forty Clients. One Mission.
          </h2>
        </div>

        <div className="relative" ref={containerRef}>
          {/* Animated Center Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[1px] bg-border transform md:-translate-x-1/2"></div>
          <motion.div 
            className="absolute left-[20px] md:left-1/2 top-0 w-[2px] bg-accent transform md:-translate-x-1/2 origin-top"
            style={{ height: lineHeight }}
          ></motion.div>

          <div className="space-y-12 md:space-y-24">
            {timelineEvents.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative flex items-center justify-between md:justify-center">
                  
                  {/* Desktop Left / Right Structure */}
                  <div className={`hidden md:flex w-1/2 ${isEven ? 'justify-end pr-12' : 'justify-start pl-12 order-last'}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      className={`max-w-sm ${isEven ? 'text-right' : 'text-left'}`}
                    >
                      <div className="font-mono text-sm text-accent mb-2">{event.year}</div>
                      <h3 className="font-display font-bold text-2xl text-primary mb-1">{event.role}</h3>
                      <div className="font-body text-sm font-medium text-primary mb-2">{event.company}</div>
                      <p className="font-body text-sm text-muted leading-relaxed">{event.desc}</p>
                    </motion.div>
                  </div>

                  {/* Mobile Structure */}
                  <div className="md:hidden w-full pl-12">
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5 }}
                      className="bg-background border border-border p-5 rounded shadow-sm"
                    >
                      <div className="font-mono text-xs text-accent mb-1">{event.year}</div>
                      <h3 className="font-display font-bold text-xl text-primary mb-1">{event.role}</h3>
                      <div className="font-body text-xs font-medium text-primary mb-2">{event.company}</div>
                      <p className="font-body text-xs text-muted leading-relaxed">{event.desc}</p>
                    </motion.div>
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-[20px] md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-accent transform -translate-x-1/2 z-10"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
