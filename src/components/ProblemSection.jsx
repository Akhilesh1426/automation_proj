import React from 'react';
import { motion } from 'framer-motion';
import { PhoneOff, UserX, Clock, MessageSquareOff } from 'lucide-react';
import './ProblemSection.css';

const problems = [
  { icon: <PhoneOff size={32} />, title: 'Missed Calls', text: 'Customers call, you\'re busy. They call your competitor instead.' },
  { icon: <UserX size={32} />, title: 'No-Shows', text: 'Without reminders, clients forget their appointments and you lose money.' },
  { icon: <Clock size={32} />, title: 'Forgotten Follow-ups', text: 'You promise to text back with dates, but get caught up in work.' },
  { icon: <MessageSquareOff size={32} />, title: 'Scattered Comms', text: 'DMs, WhatsApps, and texts are everywhere. Hard to keep track.' }
];

export default function ProblemSection() {
  return (
    <section className="section problem-section bg-light">
      <div className="container">
        <div className="problem-header">
          <h2 className="heading-lg">Sound familiar?</h2>
        </div>
        
        <div className="problem-grid">
          {problems.map((problem, idx) => (
            <motion.div 
              key={idx} 
              className="problem-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="problem-icon">
                {problem.icon}
              </div>
              <h3 className="problem-title">{problem.title}</h3>
              <p className="problem-text">{problem.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
