import React from 'react';
import { motion } from 'framer-motion';
import './FinalCtaSection.css';

export default function FinalCtaSection() {
  return (
    <section className="section bg-dark bg-tech-dots final-cta-section">
      <motion.div 
        className="container final-cta-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="heading-xl">Ready to stop losing customers to slow replies?</h2>
        <p className="text-lg">Join 20+ local businesses running on autopilot.</p>
        
        <div className="cta-wrapper">
          <button 
            className="btn btn-primary btn-large"
            onClick={() => window.dispatchEvent(new Event('open-nova-chat'))}
          >
            Talk to Nova
          </button>
        </div>
      </motion.div>
      
      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} Automation Startup. All rights reserved.</p>
      </div>
    </section>
  );
}
