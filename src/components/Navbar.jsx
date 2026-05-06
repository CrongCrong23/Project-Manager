import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['About', 'Case Studies', 'Services', 'Insights', 'Contact'];

  return (
    <>
      {/* Main Navbar */}
      <header
        className={`fixed w-full z-[90] transition-all duration-300 ${
          isScrolled ? 'bg-surface shadow-sm py-4' : 'bg-background py-6'
        }`}
        style={{ top: 0 }}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col group interactive">
            <span className="font-display italic font-bold text-2xl text-accent leading-none">EV</span>
            <span className="h-[1px] w-full bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                className="font-body text-xs uppercase tracking-[0.1em] text-primary hover:text-accent transition-colors interactive"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <a href="#contact" className="bg-accent text-white px-6 py-2.5 rounded text-sm font-body hover:bg-accent/90 hover-lift inline-block interactive shadow-sm">
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-primary interactive"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-primary/20 backdrop-blur-sm z-[110]"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-[80vw] max-w-sm bg-surface shadow-2xl z-[120] flex flex-col p-8"
            >
              <div className="flex justify-end mb-12">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-primary interactive bg-background rounded-full hover:bg-border transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col space-y-6">
                {navLinks.map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-display text-3xl text-primary hover:text-accent transition-colors interactive"
                  >
                    {link}
                  </a>
                ))}
              </nav>
              <div className="mt-auto">
                <a 
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)} 
                  className="bg-accent text-white w-full py-4 rounded text-center block font-body interactive"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
