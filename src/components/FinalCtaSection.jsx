import React from 'react';
import { motion } from 'framer-motion';
import './FinalCtaSection.css';

export default function FinalCtaSection() {
  const scrollToBooking = () => {
    document.getElementById('book-consultation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section bg-dark bg-tech-dots final-cta-section">
      <motion.div 
        className="container final-cta-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-eyebrow text-accent font-mono">ACTION PLAN</span>
        <h2 className="heading-xl final-headline">Ready to Automate Your Business?</h2>
        <p className="text-lg final-subtext">Let's audit your manual processes and build automation. Book a free 30-min consultation call today.</p>
        
        <div className="cta-wrapper final-cta-group">
          <button 
            className="btn btn-primary"
            onClick={() => window.dispatchEvent(new Event('open-nova-chat'))}
          >
            Talk to Nova
          </button>
          
          <button 
            className="btn btn-secondary"
            onClick={scrollToBooking}
          >
            Book Free Consultation
          </button>
        </div>
      </motion.div>
      
      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} AI Automation Agency. All rights reserved.</p>
      </div>
    </section>
  );
}
