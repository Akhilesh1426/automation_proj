import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Stethoscope, Wrench, Dumbbell } from 'lucide-react';
import './UseCaseGrid.css';

const cases = [
  {
    icon: <Scissors size={28} />,
    title: 'Salons & Barbershops',
    before: 'DMs go unanswered for hours.',
    after: 'Instant reply + booking link sent automatically.'
  },
  {
    icon: <Stethoscope size={28} />,
    title: 'Clinics & Dentists',
    before: 'Patients forget appointments.',
    after: 'Automated WhatsApp reminders reduce no-shows by 40%.'
  },
  {
    icon: <Wrench size={28} />,
    title: 'Home Services',
    before: 'Missed calls while on a job.',
    after: 'Auto-reply captures lead info immediately.'
  },
  {
    icon: <Dumbbell size={28} />,
    title: 'Gyms & Studios',
    before: 'Manual follow-ups with trial members.',
    after: 'Automated 3-day check-in sequence.'
  }
];

export default function UseCaseGrid() {
  return (
    <section className="section bg-light">
      <div className="container">
        <div className="use-case-header">
          <h2 className="heading-lg">Built for businesses like yours</h2>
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
              whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" }}
            >
              <div className="use-case-icon">
                {item.icon}
              </div>
              <h3 className="use-case-title">{item.title}</h3>
              <div className="use-case-state before-state">
                <span className="state-label">Before</span>
                <p>{item.before}</p>
              </div>
              <div className="use-case-state after-state">
                <span className="state-label">After</span>
                <p>{item.after}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
