import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const CountUp = ({ end, duration = 2, suffix = "", prefix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
};

const Metrics = () => {
  const kpis = [
    { value: 40, prefix: "$", suffix: "M+", label: "Total Budget Managed" },
    { value: 98, prefix: "", suffix: "%", label: "On-Time Delivery Rate" },
    { value: 200, prefix: "", suffix: "+", label: "Projects Completed" },
    { value: 8.2, prefix: "$", suffix: "M", label: "Largest Single Project", isFloat: true },
    { value: 34, prefix: "", suffix: "", label: "Enterprise Clients" },
    { value: 0, prefix: "", suffix: "", label: "Critical Post-Launch Failures" }
  ];

  return (
    <section className="py-32 bg-surface-dark relative overflow-hidden text-surface">
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-5xl md:text-6xl text-[#f8f6f1]">
            The Numbers Don't Lie
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
          {kpis.map((kpi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-5xl md:text-7xl text-accent-secondary font-bold mb-4">
                {kpi.isFloat ? (
                  <span>{kpi.prefix}8.2{kpi.suffix}</span> // Special handling for float
                ) : (
                  <CountUp end={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} />
                )}
              </div>
              <div className="font-body font-light tracking-wide text-[#f8f6f1]/80 text-sm md:text-base">
                {kpi.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
