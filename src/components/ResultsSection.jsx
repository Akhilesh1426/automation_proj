import React from 'react';
import { motion } from 'framer-motion';
import './ResultsSection.css';

const stats = [
  { 
    industry: 'BOUTIQUE SALON',
    value: '14 hrs', 
    label: 'Saved / Week',
    desc: 'Automating answers and booking confirmations.'
  },
  { 
    industry: 'FAMILY CLINIC',
    value: '35%', 
    label: 'Fewer No-shows',
    desc: 'Through timely dynamic WhatsApp reminders.'
  },
  { 
    industry: 'FITNESS STUDIO',
    value: '100%', 
    label: 'Response Rate',
    desc: 'AI replies to lead inquiries within 2 minutes.'
  }
];

export default function ResultsSection() {
  return (
    <section className="results-section bg-dark">
      <div className="container">
        
        <div className="results-grid">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx} 
              className="result-item"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <span className="result-industry font-mono text-accent">{stat.industry}</span>
              <div className="result-value text-accent">{stat.value}</div>
              <div className="result-label">{stat.label}</div>
              <p className="result-desc">{stat.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="results-disclaimer text-center font-mono">
          * Demonstrative case parameters representing typical outcomes and system capacities.
        </div>
      </div>
    </section>
  );
}
