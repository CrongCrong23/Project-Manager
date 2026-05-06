import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const categories = [
    {
      title: "Project Delivery",
      skills: ["Waterfall", "Agile", "Scrum", "Kanban", "Hybrid", "PRINCE2"]
    },
    {
      title: "Tools & Platforms",
      skills: ["Jira", "Asana", "Monday.com", "MS Project", "Notion", "Confluence", "Smartsheet"]
    },
    {
      title: "Leadership",
      skills: ["Team Building", "Stakeholder Management", "Executive Reporting", "Change Management"]
    },
    {
      title: "Financial",
      skills: ["Budget Forecasting", "P&L Oversight", "Cost Optimization", "ROI Tracking"]
    },
    {
      title: "Technical Fluency",
      skills: ["SDLC", "API Project Oversight", "Cloud Migrations", "ERP Implementations"]
    },
    {
      title: "Communication",
      skills: ["C-suite Presentations", "Workshop Facilitation", "Risk Reporting"]
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-4 block">
            Core Competencies
          </span>
          <h2 className="font-subheading text-4xl text-primary">
            What I Bring to the Table
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border/50 border border-border/50 rounded overflow-hidden">
          {categories.map((category, index) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-8 md:p-10 ${index % 4 === 0 || index % 4 === 3 ? 'bg-surface' : 'bg-background'}`}
            >
              <h3 className="font-body font-medium text-lg text-primary mb-6">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <span 
                    key={skill} 
                    className="px-3 py-1.5 bg-highlight text-accent rounded-full text-xs font-body font-medium border border-accent/10 hover:bg-accent/10 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
