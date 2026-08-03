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
            CUSTOM AI EMPLOYEES & AUTOMATIONS
          </div>
          <h1 className="heading-xl hero-title">
            Your Business Should Work Even While You Sleep
          </h1>
          <p className="text-lg hero-subtitle">
            We build custom AI systems that answer customers, qualify leads, schedule appointments, and automate repetitive tasks 24/7 so you can focus on growing your business.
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
              onClick={() => document.getElementById('book-consultation')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Free Consultation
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
