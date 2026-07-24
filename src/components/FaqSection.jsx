import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './FaqSection.css';

const faqs = [
  {
    q: 'How long does setup take?',
    a: 'Usually less than 24 hours. We connect to your existing number, build the automation flow, and test it before going live.'
  },
  {
    q: 'Do I need to change my WhatsApp number?',
    a: 'No. We connect directly to your existing WhatsApp Business number, Facebook Page, or Instagram account.'
  },
  {
    q: 'Is there a long-term contract?',
    a: 'No, all our plans are month-to-month. You can cancel anytime without hidden fees.'
  },
  {
    q: 'Is my customer data secure?',
    a: 'Absolutely. We use bank-level encryption and never share or sell your customer data. It remains 100% yours.'
  },
  {
    q: 'What if I need help or want to change my replies?',
    a: 'Our Pro plan includes priority support. Just message us, and we will update your automation flows for you.'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section bg-light">
      <div className="container faq-container">
        <div className="faq-header">
          <h2 className="heading-lg">Frequently Asked Questions</h2>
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
                    transition={{ duration: 0.3, ease: "easeInOut" }}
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
