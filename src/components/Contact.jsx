import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Zap } from 'lucide-react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("This is a demonstration. Form submission logic would connect to your backend.");
  };

  return (
    <section id="contact" className="py-24 bg-surface border-t border-border relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column - 45% */}
          <div className="lg:w-[45%]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-5xl md:text-6xl text-primary leading-tight mb-8">
                Let's Build Something<br />Exceptional Together.
              </h2>
              
              <div className="space-y-6 font-body text-primary text-lg mb-12">
                <p>
                  <a href="mailto:hello@elaravance.com" className="hover:text-accent transition-colors interactive">hello@elaravance.com</a>
                </p>
                <p>
                  <a href="tel:+12125550198" className="hover:text-accent transition-colors interactive">+1 (212) 555-0198</a>
                </p>
                <p className="text-muted">
                  New York City / Remote Worldwide
                </p>
              </div>

              <div className="mb-12">
                <a 
                  href="#" 
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex items-center gap-3 border border-accent text-accent px-6 py-4 rounded hover:bg-accent/5 transition-colors interactive font-medium font-body shadow-sm w-full md:w-auto justify-center"
                >
                  <Calendar size={20} />
                  Book a 30-Min Discovery Call
                </a>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-2 text-sm font-medium font-body text-primary bg-highlight/50 p-4 rounded border border-highlight w-fit">
                  <Zap size={16} className="text-accent" />
                  Response within 24 business hours. Guaranteed.
                </div>
                
                <div className="flex gap-6 font-body text-sm font-medium uppercase tracking-wider">
                  <a href="#" className="hover:text-accent transition-colors interactive">LinkedIn</a>
                  <a href="#" className="hover:text-accent transition-colors interactive">Twitter/X</a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - 55% Form */}
          <div className="lg:w-[55%]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-background border border-border p-8 md:p-12 rounded shadow-sm"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-xs text-muted uppercase tracking-wider mb-2">Full Name</label>
                    <input type="text" required className="w-full bg-surface border border-border rounded px-4 py-3 focus:outline-none focus:border-accent font-body text-primary transition-colors interactive" />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-muted uppercase tracking-wider mb-2">Company</label>
                    <input type="text" required className="w-full bg-surface border border-border rounded px-4 py-3 focus:outline-none focus:border-accent font-body text-primary transition-colors interactive" />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-xs text-muted uppercase tracking-wider mb-2">Email</label>
                    <input type="email" required className="w-full bg-surface border border-border rounded px-4 py-3 focus:outline-none focus:border-accent font-body text-primary transition-colors interactive" />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-muted uppercase tracking-wider mb-2">Phone (Optional)</label>
                    <input type="tel" className="w-full bg-surface border border-border rounded px-4 py-3 focus:outline-none focus:border-accent font-body text-primary transition-colors interactive" />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs text-muted uppercase tracking-wider mb-2">How can I help?</label>
                  <select className="w-full bg-surface border border-border rounded px-4 py-3 focus:outline-none focus:border-accent font-body text-primary appearance-none transition-colors interactive cursor-pointer">
                    <option>Project Recovery</option>
                    <option>New Program</option>
                    <option>Agile Coaching</option>
                    <option>Consulting</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-xs text-muted uppercase tracking-wider mb-2">Timeline</label>
                    <select className="w-full bg-surface border border-border rounded px-4 py-3 focus:outline-none focus:border-accent font-body text-primary appearance-none transition-colors interactive cursor-pointer">
                      <option>ASAP</option>
                      <option>1–3 months</option>
                      <option>3–6 months</option>
                      <option>Exploring</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-muted uppercase tracking-wider mb-2">Budget Range</label>
                    <select className="w-full bg-surface border border-border rounded px-4 py-3 focus:outline-none focus:border-accent font-body text-primary appearance-none transition-colors interactive cursor-pointer">
                      <option>Under $10K</option>
                      <option>$10K–$50K</option>
                      <option>$50K–$100K</option>
                      <option>$100K+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs text-muted uppercase tracking-wider mb-2">Message</label>
                  <textarea rows="4" required className="w-full bg-surface border border-border rounded px-4 py-3 focus:outline-none focus:border-accent font-body text-primary transition-colors interactive resize-y"></textarea>
                </div>

                <div className="flex items-center gap-3 py-2">
                  <input type="checkbox" id="nda" className="w-4 h-4 text-accent border-border rounded focus:ring-accent interactive cursor-pointer" />
                  <label htmlFor="nda" className="font-body text-sm text-muted cursor-pointer">
                    I'm open to signing an NDA before discussion
                  </label>
                </div>

                <button type="submit" className="w-full bg-accent text-white py-4 rounded font-subheading text-lg hover:bg-accent/90 transition-colors interactive shadow-md hover:shadow-lg hover:-translate-y-0.5">
                  Send Message →
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
