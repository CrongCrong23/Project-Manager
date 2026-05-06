import React from 'react';
import { Download } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-surface-dark text-[#f8f6f1] relative overflow-hidden pt-20 pb-8">
      {/* Watermark Background */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0">
        <h2 className="font-display text-[15vw] leading-none font-black text-white/[0.02] whitespace-nowrap">
          ELARA VANCE
        </h2>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20 items-center">
          
          {/* Left */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-display italic font-bold text-3xl text-accent leading-none mb-4">EV</span>
            <p className="font-subheading text-lg text-[#f8f6f1]/90">
              Delivering Results.<br />
              Building Trust.<br />
              Every Time.
            </p>
          </div>

          {/* Center */}
          <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
            {['About', 'Work', 'Case Studies', 'Services', 'Insights', 'Contact'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                className="font-body text-sm font-medium text-[#f8f6f1]/60 hover:text-accent transition-colors interactive uppercase tracking-wider"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Right */}
          <div className="flex flex-col items-center md:items-end gap-6">
            <a 
              href="/elara-vance-cv.pdf" 
              target="_blank"
              className="inline-flex items-center gap-2 border border-[#f8f6f1]/20 text-[#f8f6f1] hover:bg-[#f8f6f1]/10 px-6 py-3 rounded text-sm font-medium transition-colors interactive"
            >
              <Download size={16} />
              Download CV
            </a>
            <div className="flex gap-4">
              <a href="#" className="font-body text-sm text-[#f8f6f1]/60 hover:text-accent transition-colors interactive">LinkedIn</a>
              <a href="#" className="font-body text-sm text-[#f8f6f1]/60 hover:text-accent transition-colors interactive">Twitter/X</a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-[#f8f6f1]/10 font-body text-xs text-[#f8f6f1]/40">
          <div>© 2024 Elara Vance Strategy Group</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#f8f6f1] transition-colors interactive">Privacy Policy</a>
            <span>•</span>
            <span>Based in New York City</span>
          </div>
        </div>
      </div>
      
      {/* Absolute bottom line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-accent"></div>
    </footer>
  );
};

export default Footer;
