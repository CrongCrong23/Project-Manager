import React from 'react';
import { motion } from 'framer-motion';
import { Activity, LayoutGrid, Target, ShieldAlert } from 'lucide-react';

const Methodologies = () => {
  const frameworks = [
    {
      title: "Agile / Scrum",
      icon: <Activity size={24} className="text-accent" />,
      desc: "Sprint planning, retrospectives, backlog grooming, velocity tracking. Built for teams that need speed without sacrificing quality."
    },
    {
      title: "Waterfall & Hybrid",
      icon: <LayoutGrid size={24} className="text-accent" />,
      desc: "For regulated industries and fixed-scope engagements where structure is non-negotiable."
    },
    {
      title: "OKR Framework",
      icon: <Target size={24} className="text-accent" />,
      desc: "Aligning teams to outcomes, not outputs. Quarterly goal-setting with measurable key results at every level."
    },
    {
      title: "Risk Management",
      icon: <ShieldAlert size={24} className="text-accent" />,
      desc: "RAID logs, risk registers, contingency planning. I build projects that survive surprises."
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="mb-16">
          <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-4 block">
            How I Work
          </span>
          <h2 className="font-subheading text-4xl text-primary">
            The Frameworks Behind the Results
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {frameworks.map((fw, index) => (
            <motion.div
              key={fw.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-surface border border-border p-8 rounded group hover:border-transparent hover:shadow-lg transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
              
              <div className="w-12 h-12 bg-highlight rounded flex items-center justify-center mb-6">
                {fw.icon}
              </div>
              <h3 className="font-subheading text-xl text-primary mb-3">{fw.title}</h3>
              <p className="font-body font-light text-muted leading-relaxed">
                {fw.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methodologies;
