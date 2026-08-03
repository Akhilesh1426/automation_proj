import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './FaqSection.css';

const faqs = [
  {
    q: 'How long does a typical setup take?',
    a: 'Usually between 1 to 3 weeks depending on the complexity of your custom workflows and database syncs. Simple auto-replies or appointment dispatch lines can be live in less than 72 hours.'
  },
  {
    q: 'Do I need technical knowledge to run the system?',
    a: 'None at all. Our team handles 100% of the development, engineering, software integrations, and deployment. We deliver a ready-to-run system and show you how to monitor it.'
  },
  {
    q: 'Do you support WhatsApp automation?',
    a: 'Yes, we are official API integration developers. We connect tools directly to your business number via the WhatsApp Cloud API, enabling automated reservation chats and calendar syncs.'
  },
  {
    q: 'Can you integrate automations into our existing software?',
    a: 'Absolutely. We connect your custom automation paths directly to tools you already use (Google Calendar, HubSpot, Salesforce, Slack, Gmail, and custom business databases) via API endpoints.'
  },
  {
    q: 'Can the AI speak and respond in multiple languages?',
    a: 'Yes, our agents detect the customer\'s incoming message language automatically and can transition instantly to reply fluently in Spanish, French, Arabic, Hindi, and 50+ other languages.'
  },
  {
    q: 'Do I need to change my WhatsApp number?',
    a: 'No. We connect directly to your existing WhatsApp Business number, Facebook Page, or Instagram account.'
  },
  {
    q: 'Is there a long-term contract requirement?',
    a: 'No, our projects are priced on a custom, one-time contract basis with clear milestones. We also offer monthly support SLA retainers that you can cancel anytime.'
  },
  {
    q: 'Is my customer data secure?',
    a: 'Absolutely. We use industry-standard encryption protocols and never sell or store your customer data on third-party servers. All data processed belongs entirely to you.'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section bg-light faq-section">
      <div className="container faq-container">
        
        <div className="faq-header text-center">
          <span className="section-eyebrow text-accent font-mono">SUPPORT</span>
          <h2 className="heading-lg">Frequently Asked Questions</h2>
          <p className="text-lg section-subtitle">Clear answers to help you understand our setup processes and integrations.</p>
        </div>
        
        <div className="faq-list">
          {faqs.map((faq, idx) => (
            <div key={idx} className={`faq-item ${openIndex === idx ? 'open' : ''}`}>
              <button 
                className="faq-question" 
                onClick={() => toggleFaq(idx)}
                aria-expanded={openIndex === idx}
              >
                <span>{faq.q}</span>
                <ChevronDown 
                  className={`faq-icon ${openIndex === idx ? 'rotated' : ''}`} 
                  size={20} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="faq-answer-wrapper"
                  >
                    <div className="faq-answer">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
