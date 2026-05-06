import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const articles = [
  {
    tag: "Leadership / Strategy",
    date: "Oct 12, 2024",
    title: "Why 70% of Digital Transformations Fail (And How to Be in the 30%)",
    excerpt: "The most common failure point isn't technology—it's middle management resistance. Here's how to secure buy-in across all levels.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    tag: "Methodology",
    date: "Sep 28, 2024",
    title: "The RAID Log Is Not Enough: A Modern Approach to Risk Management",
    excerpt: "Static spreadsheets don't prevent crises. Building a dynamic, leading-indicator risk framework that actually works.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    tag: "Case Study",
    date: "Aug 15, 2024",
    title: "How I Rescued a $6M Project That Was 4 Months Behind",
    excerpt: "A tactical breakdown of the first 30 days of triage, stabilization, and getting a derailed enterprise initiative back on track.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800&h=500"
  }
];

const Insights = () => {
  return (
    <section id="insights" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono text-xs tracking-widest text-accent uppercase font-medium mb-4 block">
              Insights
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-primary">
              Thinking Out Loud on Leadership & Delivery
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-accent font-medium hover:text-primary transition-colors interactive shrink-0">
            View All Articles <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col group interactive"
            >
              <div className="aspect-[16/10] overflow-hidden mb-6 rounded-sm bg-border/20">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono text-[10px] font-medium tracking-wider text-accent uppercase bg-highlight px-2 py-1 rounded">
                  {article.tag}
                </span>
                <span className="font-mono text-[10px] text-muted">
                  {article.date}
                </span>
              </div>
              
              <h3 className="font-display font-bold text-2xl text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2">
                {article.title}
              </h3>
              
              <p className="font-body font-light text-muted text-sm leading-relaxed mb-6 line-clamp-3">
                {article.excerpt}
              </p>
              
              <div className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-accent group-hover:gap-3 transition-all">
                Read Article <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
