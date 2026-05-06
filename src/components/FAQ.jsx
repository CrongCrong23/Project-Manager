import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const faqs = [
  {
    q: "What industries do you work in?",
    a: "Finance, Healthcare, E-Commerce, SaaS, Government, Logistics."
  },
  {
    q: "Do you work remotely or on-site?",
    a: "Both. Preference for hybrid on enterprise engagements to ensure high-bandwidth communication during critical phases."
  },
  {
    q: "How quickly can you start?",
    a: "Typically within 2 weeks of signed contract, allowing for proper onboarding and initial discovery."
  },
  {
    q: "What's your typical engagement length?",
    a: "3 months to 2 years depending on scope. I focus on outcomes, not billable hours, and aim to build internal capability so you don't need me forever."
  },
  {
    q: "Do you work with startups or only enterprise?",
    a: "Both, but I have a minimum team size requirement of 5 people. My frameworks provide the most value when there is cross-functional complexity."
  },
  {
    q: "Can you manage multiple projects simultaneously?",
    a: "Yes, currently managing 3 concurrent enterprise programs through rigorous delegation, clear OKRs, and established governance models."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-4 block">
            Common Questions
          </span>
          <h2 className="font-subheading text-4xl text-primary">
            Before You Reach Out
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`bg-surface border rounded overflow-hidden transition-colors ${
                  isOpen ? 'border-border border-l-4 border-l-accent' : 'border-transparent border-l-4 border-l-transparent shadow-sm'
                }`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center interactive focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-body font-medium text-primary md:text-lg pr-8">
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="shrink-0 text-accent"
                  >
                    <Plus size={24} />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 font-body text-muted leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
