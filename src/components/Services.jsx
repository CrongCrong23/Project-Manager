import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: "Fractional Project Director",
    price: "$450/day",
    desc: "Embedded leadership for teams without a dedicated PM. Strategic oversight without full-time overhead."
  },
  {
    title: "Project Recovery",
    price: "Custom",
    desc: "For projects off-track, over budget, or losing stakeholder confidence. Triage, stabilize, deliver."
  },
  {
    title: "Agile Coaching & Training",
    price: "$3,500 / workshop",
    desc: "Team transformation through hands-on Agile coaching, Scrum training, and process redesign."
  },
  {
    title: "Strategic Consulting",
    price: "$750/hr",
    desc: "Executive advisory on program strategy, portfolio governance, and operational efficiency."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-4 block">
            Work With Elara
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-primary">
            Flexible Engagements Built Around Your Needs
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-surface border border-border p-8 rounded group hover:-translate-y-1 hover:shadow-lg hover:border-l-accent border-l-4 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-subheading text-xl text-primary">{service.title}</h3>
                <span className="font-mono text-xs text-accent bg-highlight px-2 py-1 rounded">
                  {service.price}
                </span>
              </div>
              <p className="font-body text-sm text-muted leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center flex flex-col items-center">
          <p className="font-body italic text-muted text-sm mb-6">
            All engagements begin with a complimentary 30-minute discovery call.
          </p>
          <a href="#contact" className="inline-flex items-center gap-2 text-accent font-medium hover:text-primary transition-colors interactive group">
            View Full Services <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
