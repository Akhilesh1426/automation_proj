import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Stethoscope, Dumbbell, Utensils, GraduationCap, Home } from 'lucide-react';
import './UseCaseGrid.css';

const cases = [
  {
    icon: <Utensils size={24} />,
    title: 'Restaurants & Cafes',
    before: 'Staff spends hours answering calls and WhatsApp messages coordinates bookings.',
    after: 'AI Assistant answers immediately, handles table reservations, and alerts the host.'
  },
  {
    icon: <Stethoscope size={24} />,
    title: 'Medical Clinics & Dentists',
    before: 'Patients miss slots. Staff spends all morning sending manual booking checks.',
    after: 'Automated 1-click WhatsApp reminder system reduces no-shows by 40%.'
  },
  {
    icon: <Dumbbell size={24} />,
    title: 'Gyms & Training Studios',
    before: 'Trial sign-ups go cold because staff fails to follow up within 24 hours.',
    after: 'Immediate WhatsApp sequence fires after sign-up, sending waivers and scheduling class.'
  },
  {
    icon: <GraduationCap size={24} />,
    title: 'Coaching & Education',
    before: 'Days wasted emailing parents back-and-forth about tutor slots.',
    after: 'Immediate scheduling page is auto-sent in chat, matching pupil calendar bookings.'
  },
  {
    icon: <Home size={24} />,
    title: 'Real Estate Agencies',
    before: 'Leads from portal inquiries come in overnight but get response hours later.',
    after: 'AI answers late-night inquiries in 2 minutes, books viewing appointments.'
  },
  {
    icon: <Scissors size={24} />,
    title: 'Local Salons & Spas',
    before: 'Answering calls interrupts hair styling, or rings out when reception is busy.',
    after: 'Missed calls trigger auto-SMS with smart WhatsApp booking assistant link.'
  }
];

export default function UseCaseGrid() {
  return (
    <section className="section bg-light usecase-section">
      <div className="container">
        
        <div className="use-case-header text-center">
          <span className="section-eyebrow text-accent font-mono">BEFORE & AFTER</span>
          <h2 className="heading-lg">Transforming Daily Business Operations</h2>
          <p className="text-lg section-subtitle">See how custom automations replace repetitive, manual bottlenecks across industries.</p>
        </div>
        
        <div className="use-case-grid">
          {cases.map((item, idx) => (
            <motion.div 
              key={idx} 
              className="use-case-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5, boxShadow: "0 15px 30px rgba(0, 0, 0, 0.2)" }}
            >
              <div className="use-case-top">
                <div className="use-case-icon text-accent">
                  {item.icon}
                </div>
                <h3 className="use-case-title">{item.title}</h3>
              </div>
              
              <div className="use-case-body">
                <div className="use-case-state before-state">
                  <span className="state-label">Before</span>
                  <p>{item.before}</p>
                </div>
                <div className="use-case-state after-state">
                  <span className="state-label text-accent">After</span>
                  <p>{item.after}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
