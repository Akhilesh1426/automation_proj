import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, CheckCheck } from 'lucide-react';
import './ProofOfWorkSection.css';

const caseStudies = [
  {
    client: 'Glow Up Salon',
    industry: 'Beauty & Wellness',
    metric: '+45%',
    metricLabel: 'Increase in booked appointments',
    chat: [
      { sender: 'user', text: 'Hi, do you have any slots available for a haircut tomorrow?' },
      { sender: 'bot', text: 'Hi there! 👋 Yes, we have slots at 11:00 AM and 2:30 PM tomorrow. Which one works for you?' },
      { sender: 'user', text: '11 AM please!' },
      { sender: 'bot', text: 'Great! You are booked for 11:00 AM. See you then! ✂️' }
    ]
  },
  {
    client: 'FixIt Auto Repair',
    industry: 'Automotive',
    metric: '12 hrs',
    metricLabel: 'Saved per week on follow-ups',
    chat: [
      { sender: 'bot', text: 'Hello! Your car inspection is due next week. Would you like to schedule a drop-off?' },
      { sender: 'user', text: 'Yes, can I drop it off Monday morning?' },
      { sender: 'bot', text: 'Perfect. See you Monday morning between 8-10 AM! 🚗' }
    ]
  }
];

export default function ProofOfWorkSection() {
  return (
    <section className="section bg-dark bg-tech-dots">
      <div className="container">
        <div className="pow-header">
          <h2 className="heading-lg">Proof of Work</h2>
          <p className="text-lg">Real conversations. Real bookings. Zero manual effort.</p>
        </div>
        
        <div className="pow-grid">
          {caseStudies.map((study, idx) => (
            <motion.div 
              key={idx} 
              className="pow-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <div className="pow-card-header">
                <div>
                  <h3 className="pow-client">{study.client}</h3>
                  <span className="pow-industry font-mono">{study.industry}</span>
                </div>
                <div className="pow-metric-box">
                  <div className="pow-metric text-accent">{study.metric}</div>
                  <div className="pow-metric-label">{study.metricLabel}</div>
                </div>
              </div>
              
              <div className="pow-chat-simulator">
                <div className="chat-header">
                  <MessageCircle size={16} />
                  <span>Automated Booking Flow</span>
                </div>
                <div className="chat-body">
                  {study.chat.map((msg, i) => (
                    <div key={i} className={`chat-bubble-wrapper ${msg.sender}`}>
                      <div className={`chat-bubble ${msg.sender}`}>
                        {msg.text}
                        <div className="chat-meta">
                          <span>10:4{i} AM</span>
                          {msg.sender === 'user' && <CheckCheck size={12} className="read-receipt" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
