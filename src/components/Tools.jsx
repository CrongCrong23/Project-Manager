import React from 'react';
import { motion } from 'framer-motion';

const toolsList = [
  { name: "Jira", desc: "Advanced workflow customization & sprint tracking", level: 5 },
  { name: "Asana", desc: "Cross-functional portfolio management", level: 5 },
  { name: "Monday.com", desc: "High-level executive dashboarding", level: 4 },
  { name: "Notion", desc: "Knowledge base & documentation architecture", level: 5 },
  { name: "Confluence", desc: "Technical spec & PRD repository management", level: 5 },
  { name: "Smartsheet", desc: "Complex dependencies & resource allocation", level: 4 },
  { name: "MS Project", desc: "Traditional waterfall & critical path analysis", level: 5 },
  { name: "Slack", desc: "Automated workflow integrations", level: 5 },
  { name: "Figma", desc: "Design-engineering handoff & stakeholder comms", level: 3 },
  { name: "Tableau", desc: "Custom KPI reporting & data visualization", level: 3 },
  { name: "Salesforce", desc: "CRM implementation oversight", level: 4 },
  { name: "SAP", desc: "ERP transformation & module rollout", level: 3 }
];

const Tools = () => {
  const renderDots = (level) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((dot) => (
          <div 
            key={dot} 
            className={`w-1.5 h-1.5 rounded-full ${dot <= level ? 'bg-accent' : 'bg-border'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-24 bg-surface">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-16">
          <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-4 block">
            Tools & Platforms
          </span>
          <h2 className="font-display text-4xl text-primary">
            The Digital Workspace
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {toolsList.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-background border border-border p-5 rounded hover:border-accent hover:-translate-y-1 hover:shadow-md transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-body font-medium text-primary">{tool.name}</h3>
                {renderDots(tool.level)}
              </div>
              <p className="font-body text-xs text-muted leading-relaxed line-clamp-2">
                {tool.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;
