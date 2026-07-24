import React from 'react';
import { motion } from 'framer-motion';
import HeroDiagram from './HeroDiagram';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section bg-dark bg-tech-dots">
      <div className="container hero-container">
        
        {/* Left Column - Copy */}
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-eyebrow text-accent font-mono">
            AUTOMATION FOR LOCAL BUSINESSES
          </div>
          <h1 className="heading-xl hero-title">
            Experience Unmatched AI Automation
          </h1>
          <p className="text-lg hero-subtitle">
            Empower your business with our AI consultant, delivering precise task automation and rapid responses to elevate your productivity.
          </p>
          
          <div className="hero-cta-group">
            <button 
              className="btn btn-primary"
              onClick={() => window.dispatchEvent(new Event('open-nova-chat'))}
            >
              Talk to Nova — AI Consultant
            </button>
            <button 
              className="btn btn-secondary"
            >
              Book a Consultation
            </button>
          </div>
        </motion.div>

        {/* Right Column - Diagram */}
        <div className="hero-visual">
          <HeroDiagram />
        </div>

      </div>
    </section>
  );
}
