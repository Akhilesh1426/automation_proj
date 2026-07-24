import React from 'react';
import { motion } from 'framer-motion';
import { Link, Settings, Sparkles } from 'lucide-react';
import './HowItWorksSection.css';

const steps = [
  { 
    id: 1, 
    icon: <Link size={32} />, 
    title: 'Connect your number/socials',
    desc: 'Link your WhatsApp, Instagram, or Facebook in one click.'
  },
  { 
    id: 2, 
    icon: <Settings size={32} />, 
    title: 'We build your automation',
    desc: 'We set up your custom auto-replies and booking flow.'
  },
  { 
    id: 3, 
    icon: <Sparkles size={32} />, 
    title: 'Leads get captured automatically',
    desc: 'Never lift a finger. Missed calls turn into booked appointments.'
  }
];

export default function HowItWorksSection() {
  return (
    <section className="section hiw-section bg-dark bg-tech-dots">
      <div className="container">
        <div className="hiw-header">
          <h2 className="heading-lg">Set up once. Runs forever.</h2>
        </div>

        <div className="hiw-flow">
          {steps.map((step, idx) => (
            <React.Fragment key={step.id}>
              <motion.div 
                className="hiw-step"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.3 }}
              >
                <div className="hiw-icon">
                  <span className="hiw-number font-mono">{step.id}</span>
                  {step.icon}
                </div>
                <h3 className="hiw-title">{step.title}</h3>
                <p className="hiw-desc">{step.desc}</p>
              </motion.div>
              
              {idx < steps.length - 1 && (
                <motion.div 
                  className="hiw-connector"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: (idx * 0.3) + 0.3 }}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
