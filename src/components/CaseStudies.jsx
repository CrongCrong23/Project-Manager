import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

const cases = [
  {
    id: "atlas",
    title: "Operation Atlas",
    clientType: "Global Financial Services Firm",
    industry: "Fortune 100",
    timeline: "18 months",
    budget: "$8.2M",
    role: "Program Manager",
    challenge: "Legacy system sunset, data integrity risk, regulatory compliance in 7 jurisdictions.",
    outcome: "Delivered 3 weeks ahead of schedule, $1.1M under budget, zero compliance violations.",
    kpis: [
      { label: "Budget Variance", value: "-13%" },
      { label: "Timeline", value: "-3 weeks" },
      { label: "User Adoption", value: "94%" },
      { label: "Defects Post-Launch", value: "0" }
    ],
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800&h=600",
    details: "Led a cross-functional team of 45 members to migrate enterprise CRM data across 14 countries. Managed rigorous regulatory compliance checks and balanced competing stakeholder priorities across regions. Implemented a phased rollout strategy that eliminated downtime."
  },
  {
    id: "meridian",
    title: "Project Meridian",
    clientType: "Global E-Commerce Platform",
    industry: "Series D Startup",
    timeline: "12 months",
    budget: "$4.5M",
    role: "Senior Agile Coach & Delivery Lead",
    challenge: "Engineering team misalignment, scope creep, investor deadline pressure.",
    outcome: "Launched on time, 40% improvement in deployment frequency, team velocity up 65%.",
    kpis: [
      { label: "Sprint Velocity", value: "+65%" },
      { label: "Deployment Freq", value: "+40%" },
      { label: "Scope Creep Incidents", value: "0" },
      { label: "Team NPS", value: "92" }
    ],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800&h=600",
    details: "Restructured 6 engineering teams from a chaotic monolithic structure into autonomous microservice squads. Introduced strict Agile ceremonies, redefined the definition of 'Done', and implemented OKR alignment that tied daily engineering tasks directly to board-level objectives."
  },
  {
    id: "lighthouse",
    title: "The Lighthouse Program",
    clientType: "National Healthcare Network",
    industry: "Healthcare",
    timeline: "24 months",
    budget: "$12M",
    role: "Program Director",
    challenge: "Legacy infrastructure, clinical staff resistance, HIPAA compliance, parallel operations during migration.",
    outcome: "Zero downtime during cutover, $2.4M in operational savings Year 1, staff satisfaction up 38%.",
    kpis: [
      { label: "Downtime", value: "0 hrs" },
      { label: "Cost Savings Y1", value: "$2.4M" },
      { label: "Staff Satisfaction", value: "+38%" },
      { label: "Compliance", value: "100%" }
    ],
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800&h=600",
    details: "Directed the complete digital transformation of patient records across 22 hospitals. Conducted extensive change management workshops with clinical staff to ensure buy-in. Established a robust risk mitigation framework that allowed parallel operations of old and new systems until stability was proven."
  }
];

const CaseStudies = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="case-studies" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-16 max-w-2xl">
          <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-4 block">
            Case Studies
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-[60px] italic text-primary leading-tight">
            The Work That Defines the Career
          </h2>
        </div>

        <div className="space-y-8">
          {cases.map((study, index) => (
            <motion.div 
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-surface border border-border border-l-4 border-l-accent rounded-r shadow-sm overflow-hidden"
            >
              <div className="p-8 lg:p-10 relative">
                {/* Meta row */}
                <div className="flex flex-wrap gap-4 text-xs font-mono text-muted uppercase tracking-wider mb-6 pb-4 border-b border-border/50">
                  <span className="text-primary font-medium">{study.clientType}</span>
                  <span className="hidden md:inline">•</span>
                  <span>{study.industry}</span>
                  <span className="hidden md:inline">•</span>
                  <span>{study.timeline}</span>
                  <span className="hidden md:inline">•</span>
                  <span>{study.budget}</span>
                </div>

                <div className="flex flex-col lg:flex-row gap-10">
                  {/* Left Content */}
                  <div className="lg:w-2/3">
                    <h3 className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">
                      {study.title}
                    </h3>
                    <p className="font-mono text-sm text-accent mb-8">Role: {study.role}</p>

                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      <div>
                        <h4 className="font-body font-medium text-primary text-sm uppercase tracking-wider mb-2">The Challenge</h4>
                        <p className="font-body text-sm text-muted leading-relaxed">{study.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-body font-medium text-primary text-sm uppercase tracking-wider mb-2">The Outcome</h4>
                        <p className="font-body text-sm text-muted leading-relaxed">{study.outcome}</p>
                      </div>
                    </div>

                    {/* KPIs Mini Dashboard */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      {study.kpis.map((kpi, i) => (
                        <div key={i} className="bg-background border border-border/50 p-4 rounded text-center">
                          <div className="font-display text-2xl font-bold text-primary mb-1">{kpi.value}</div>
                          <div className="font-body text-[10px] uppercase tracking-wider text-muted">{kpi.label}</div>
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => toggleExpand(study.id)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-primary transition-colors interactive mt-4"
                    >
                      {expandedId === study.id ? 'Close Details' : 'Read Full Case Study'}
                      {expandedId === study.id ? <ChevronUp size={16} /> : <ArrowRight size={16} />}
                    </button>

                    {/* Expandable Content */}
                    <AnimatePresence>
                      {expandedId === study.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{ height: 'auto', opacity: 1, marginTop: 24 }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={{ duration: 0.4, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pt-6 border-t border-border">
                            <h4 className="font-body font-medium text-primary text-sm uppercase tracking-wider mb-3">Execution Details</h4>
                            <p className="font-body text-sm text-muted leading-relaxed">{study.details}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Right Image */}
                  <div className="lg:w-1/3 relative w-full mt-8 lg:mt-0">
                    <div className="absolute inset-0 -top-10 -right-10 -bottom-10 bg-background rotate-3 transform origin-bottom-right rounded-bl-3xl"></div>
                    <img 
                      src={study.image} 
                      alt={study.title} 
                      className="relative z-10 w-full h-full object-cover rounded shadow-md aspect-video lg:aspect-square"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
