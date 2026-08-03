import React from 'react';
import { motion } from 'framer-motion';
import { PhoneOff, UserX, Clock, MessageSquareOff } from 'lucide-react';
import './ProblemSection.css';

const problems = [
  {
    icon: <PhoneOff size={28} />,
    title: 'Missed Business Calls',
    problem: 'You are busy serving clients or on-site and cannot pick up the phone.',
    cost: 'Immediate booking bounce. Impatient callers hang up and call your closest competitor.',
    solution: 'Our AI agent instantly texts the missed caller a WhatsApp booking link.'
  },
  {
    icon: <UserX size={28} />,
    title: 'Costly Appointment No-Shows',
    problem: 'Clients forget their slots because you don\'t have time to text reminders manually.',
    cost: 'Dead time, wasted payroll, and hundreds of dollars in lost booking revenue.',
    solution: 'Systematic WhatsApp reminders with interactive 1-click confirmation buttons.'
  },
  {
    icon: <Clock size={28} />,
    title: 'Forgotten Follow-ups',
    problem: 'You promise to text back with date availability but get caught up in manual work.',
    cost: 'Interested leads cool down, causing potential client relationships to fade.',
    solution: 'Automated follow-up campaigns that nurture prospects until they successfully book.'
  },
  {
    icon: <MessageSquareOff size={28} />,
    title: 'Scattered Inbox Chaos',
    problem: 'Managing inquiries split across Instagram, Facebook, SMS, work email, and WhatsApp.',
    cost: 'Messages get completely lost. Frustrated prospects complain about slow replies.',
    solution: 'One unified AI worker reads, qualifies, and schedules leads across all platforms.'
  }
];

export default function ProblemSection() {
  return (
    <section className="section problem-section bg-light">
      <div className="container">
        
        <div className="problem-header text-center">
          <span className="section-eyebrow text-accent font-mono">THE PROBLEM</span>
          <h2 className="heading-lg">Is Your Operations Inbox Leaking Revenue?</h2>
          <p className="text-lg section-subtitle">Running a business is hard enough. Don't let administration work cap your growth.</p>
        </div>
        
        <div className="problem-grid">
          {problems.map((item, idx) => (
            <motion.div 
              key={idx} 
              className="problem-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="problem-card-top">
                <div className="problem-icon">
                  {item.icon}
                </div>
                <h3 className="problem-title">{item.title}</h3>
              </div>
              
              <div className="problem-card-body">
                <div className="flow-step">
                  <span className="flow-label font-mono">PROBLEM:</span>
                  <p className="flow-text">{item.problem}</p>
                </div>
                
                <div className="flow-step cost-step">
                  <span className="flow-label font-mono">COST:</span>
                  <p className="flow-text">{item.cost}</p>
                </div>

                <div className="flow-step solution-step">
                  <span className="flow-label font-mono text-accent">SOLUTION:</span>
                  <p className="flow-text">{item.solution}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
