import React from 'react';
import { motion } from 'framer-motion';

const certs = [
  { name: "PMP — Project Management Professional", org: "PMI", year: "2016" },
  { name: "SAFe 5.0 Agilist", org: "Scaled Agile", year: "2019" },
  { name: "Six Sigma Green Belt", org: "ASQ", year: "2018" },
  { name: "PRINCE2 Practitioner", org: "Axelos", year: "2017" },
  { name: "Certified Scrum Master", org: "Scrum Alliance", year: "2015" }
];

const edu = [
  { name: "MBA, Operations & Strategy", org: "Columbia Business School", year: "2014" },
  { name: "B.S. Industrial Engineering", org: "Cornell University", year: "2012" },
  { name: "Executive Leadership Program", org: "Harvard Business School Online", year: "2021" }
];

const Credentials = () => {
  return (
    <section className="py-24 bg-surface border-b border-border">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="mb-16">
          <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-4 block">
            Credentials
          </span>
          <h2 className="font-display text-4xl text-primary">
            Continuous Learning & Formal Training
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-subheading text-2xl text-primary mb-8 border-b border-border pb-4">
              Certifications
            </h3>
            <ul className="space-y-6">
              {certs.map((cert, i) => (
                <li key={i} className="pl-4 border-l-2 border-accent relative group hover:bg-background/50 p-2 rounded transition-colors -ml-2">
                  <div className="font-body font-medium text-sm text-primary uppercase tracking-wider mb-1">
                    {cert.org}
                  </div>
                  <div className="font-display text-xl text-primary mb-1">
                    {cert.name}
                  </div>
                  <div className="font-mono text-xs text-muted">
                    {cert.year}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-subheading text-2xl text-primary mb-8 border-b border-border pb-4">
              Education
            </h3>
            <ul className="space-y-6">
              {edu.map((item, i) => (
                <li key={i} className="pl-4 border-l-2 border-accent relative group hover:bg-background/50 p-2 rounded transition-colors -ml-2">
                  <div className="font-body font-medium text-sm text-primary uppercase tracking-wider mb-1">
                    {item.org}
                  </div>
                  <div className="font-display text-xl text-primary mb-1">
                    {item.name}
                  </div>
                  <div className="font-mono text-xs text-muted">
                    {item.year}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
