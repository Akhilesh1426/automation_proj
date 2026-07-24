import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import './PricingSection.css';

const tiers = [
  {
    name: 'Starter',
    price: '$49',
    period: '/mo',
    desc: 'Perfect for solo professionals.',
    features: ['Missed call auto-reply', 'Basic booking links', '100 automated texts/mo', 'Email support'],
    popular: false,
    btnClass: 'btn-secondary'
  },
  {
    name: 'Pro',
    price: '$99',
    period: '/mo',
    desc: 'For busy clinics and salons.',
    features: ['Everything in Starter', 'Appointment reminders', 'Review requests', 'Unlimited texts', 'Priority support'],
    popular: true,
    btnClass: 'btn-primary'
  }
];

export default function PricingSection() {
  return (
    <section className="section bg-light">
      <div className="container">
        <div className="pricing-header">
          <h2 className="heading-lg">Simple, transparent pricing</h2>
        </div>
        
        <div className="pricing-grid">
          {tiers.map((tier, idx) => (
            <motion.div 
              key={idx} 
              className={`pricing-card ${tier.popular ? 'popular' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              {tier.popular && <div className="popular-badge">Most Popular</div>}
              
              <div className="pricing-card-header">
                <h3 className="tier-name">{tier.name}</h3>
                <p className="tier-desc">{tier.desc}</p>
                <div className="tier-price">
                  <span className="price">{tier.price}</span>
                  <span className="period">{tier.period}</span>
                </div>
              </div>
              
              <ul className="tier-features">
                {tier.features.map((feature, i) => (
                  <li key={i}>
                    <Check size={18} className="feature-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`btn ${tier.btnClass} w-full`}>Get Started</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
