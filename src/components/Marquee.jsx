import React from 'react';
import { motion } from 'framer-motion';

const Marquee = () => {
  const items = [
    "PROJECT MANAGEMENT", "AGILE & SCRUM", "RISK MITIGATION", 
    "STAKEHOLDER ALIGNMENT", "DIGITAL TRANSFORMATION", 
    "BUDGET GOVERNANCE", "CROSS-FUNCTIONAL LEADERSHIP", "OKR FRAMEWORKS"
  ];

  // Double the items for seamless looping
  const marqueeContent = [...items, ...items, ...items];

  return (
    <div className="bg-surface-dark py-4 overflow-hidden border-y border-border/20 flex whitespace-nowrap">
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20
        }}
        className="flex items-center"
      >
        {marqueeContent.map((item, index) => (
          <React.Fragment key={index}>
            <span className="font-mono text-sm tracking-widest text-[#f8f6f1]/90 uppercase px-8">
              {item}
            </span>
            <span className="text-accent-secondary/50">✦</span>
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
