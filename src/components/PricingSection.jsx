import React from 'react';
import { motion } from 'framer-motion';
import { Check, Shield } from 'lucide-react';
import './PricingSection.css';

const tiers = [
  {
    name: 'Starter Automation',
    desc: 'Automates a single manual bottleneck.',
    pricing: 'Custom Tier',
    features: [
      '1 Core channel (WhatsApp/SMS OR web)',
      'Basic auto-reply & FAQ dialogs',
      'Lead logging to Google Sheets/Excel',
      'Email/Slack notifications for owner',
      '14 Days post-launch support & tuning'
    ],
    popular: false,
    btnClass: 'btn-secondary'
  },
  {
    name: 'Business Automation',
    desc: 'Fully connected operational workflows.',
    pricing: 'Custom Tier',
    features: [
      'Multi-channel AI (WhatsApp + IG + FB)',
      'Advanced appointment booking engine',
      'Full CRM integration (HubSpot, Salesforce)',
      'Customer reminder + follow-up campaigns',
      '30 Days active support & metrics review'
    ],
    popular: true,
    btnClass: 'btn-primary'
  },
  {
    name: 'Enterprise AI',
    desc: 'Custom-designed intelligent systems.',
    pricing: 'Custom Tier',
    features: [
      'Custom database-trained knowledge bots',
      'AI Voice Agents & automated call routing',
      'Legacy software API integrations',
      'Multi-lingual speech/text processing',
      'Dedicated manager & priority SLA support'
    ],
    popular: false,
    btnClass: 'btn-secondary'
  }
];

export default function PricingSection() {
  const scrollToBooking = () => {
    document.getElementById('book-consultation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section bg-light pricing-section">
      <div className="container">
        
        <div className="pricing-header text-center">
          <span className="section-eyebrow text-accent font-mono">OUR PRICING BASIS</span>
          <h2 className="heading-lg">How We Price Our Projects</h2>
          <p className="text-lg section-subtitle">We build custom systems tailored to your workflows. No subscriptions. Pay only for the code we deliver.</p>
        </div>
        
        <div className="pricing-grid">
          {tiers.map((tier, idx) => (
            <motion.div 
              key={idx} 
              className={`pricing-card ${tier.popular ? 'popular' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              {tier.popular && <div className="popular-badge">High Value</div>}
              
              <div className="pricing-card-header">
                <h3 className="tier-name">{tier.name}</h3>
                <p className="tier-desc">{tier.desc}</p>
                <div className="tier-price">
                  <span className="price">{tier.pricing}</span>
                </div>
              </div>
              
              <ul className="tier-features">
                {tier.features.map((feature, i) => (
                  <li key={i}>
                    <Check size={16} className="feature-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`btn ${tier.btnClass} w-full`}
                onClick={scrollToBooking}
              >
                Request Quote
              </button>
            </motion.div>
          ))}
        </div>
        
        <div className="pricing-protection text-center font-mono">
          <Shield size={14} className="protection-icon text-accent" />
          <span>Every deployment includes a full code guarantee and handover documentation.</span>
        </div>
      </div>
    </section>
  );
}
