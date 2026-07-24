import React from 'react';
import { motion } from 'framer-motion';
import './ResultsSection.css';

const stats = [
  { value: '3x', label: 'Fewer Missed Leads' },
  { value: '12+', label: 'Hours Saved/Week' },
  { value: '40%', label: 'More Repeat Bookings' }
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
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <div className="result-value text-accent">{stat.value}</div>
              <div className="result-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
