import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, ClipboardList, Cpu, Code, Rocket, HeartHandshake } from 'lucide-react';
import './HowItWorksSection.css';

const steps = [
  { 
    id: 1, 
    icon: <PhoneCall size={24} />, 
    title: 'Free Consultation',
    desc: 'A quick 30-minute session to analyze your manual business bottlenecks.'
  },
  { 
    id: 2, 
    icon: <ClipboardList size={24} />, 
    title: 'Workflow Analysis',
    desc: 'We map out your current team operations from customer contact to final review.'
  },
  { 
    id: 3, 
    icon: <Cpu size={24} />, 
    title: 'Custom AI Design',
    desc: 'You receive a complete blueprint outlining integrations, message response logic, and metrics.'
  },
  { 
    id: 4, 
    icon: <Code size={24} />, 
    title: 'Professional Build',
    desc: 'Our engineers construct your automations, CRM syncs, and custom prompts.'
  },
  { 
    id: 5, 
    icon: <Rocket size={24} />, 
    title: 'Live Launch',
    desc: 'We hook the system up to your live WhatsApp, web dashboard, and active channels.'
  },
  { 
    id: 6, 
    icon: <HeartHandshake size={24} />, 
    title: 'Support & Optimizations',
    desc: 'We track conversation metrics weekly, update paths, and keep the engine humming.'
  }
];

export default function HowItWorksSection() {
  return (
    <section className="section hiw-section bg-dark bg-tech-dots">
      <div className="container">
        
        <div className="hiw-header text-center">
          <span className="section-eyebrow text-accent font-mono">OUR SYSTEMATIZED PROCESS</span>
          <h2 className="heading-lg">How We Build Your Automation</h2>
          <p className="text-lg section-subtitle">From consultation call to a fully automated business backend in six structured steps.</p>
        </div>

        <div className="hiw-flow-grid">
          {steps.map((step, idx) => (
            <motion.div 
              key={step.id}
              className="hiw-step-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="hiw-card-header">
                <span className="hiw-step-num font-mono">0{step.id}</span>
                <div className="hiw-icon-circle text-accent">
                  {step.icon}
                </div>
              </div>
              <h3 className="hiw-step-title">{step.title}</h3>
              <p className="hiw-step-desc">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="hiw-footer-cta text-center">
          <button 
            className="btn btn-primary"
            onClick={() => document.getElementById('book-consultation')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start with Step 1: Book Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
