import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare } from 'lucide-react';
import './Testimonials.css';

const reviews = [
  {
    rating: 5,
    title: 'Saves 14 Hours Every Week',
    quote: 'Before this, my front desk was constantly answering text inquiries. The WhatsApp assistant now fields scheduling questions and coordinates OpenTable reservations in the background. My team can focus on client bookings.',
    author: 'Sarah K.',
    role: 'Salon & Spa Owner',
    label: 'Demo Testimonial'
  },
  {
    rating: 5,
    title: 'No-Shows Reduced to Near Zero',
    quote: 'Patients booking dentist visits can easily forget. The auto-reminder checks with simple WhatsApp buttons have reduced our cancelled slots by 40%. It paid for itself within two weeks of operation.',
    author: 'Dr. Dave R.',
    role: 'Apex Dental Care',
    label: 'Demo Testimonial'
  },
  {
    rating: 5,
    title: 'Late Night Leads Captured Instantly',
    quote: 'Home service inquiries often come in overnight. The AI answers immediately at 2 AM, qualifies project square footage, and drops the record straight to our HubSpot CRM. We wake up to qualified jobs in queue.',
    author: 'Marcus Y.',
    role: 'Premier Drywall & Painting',
    label: 'Demo Testimonial'
  }
];

export default function Testimonials() {
  return (
    <section className="section bg-dark testimonials-section">
      <div className="container">
        
        <div className="testimonials-header text-center">
          <span className="section-eyebrow text-accent font-mono">BUSINESS REVIEWS</span>
          <h2 className="heading-lg">What Business Owners Say</h2>
          <p className="text-lg section-subtitle">Real reviews from our early automation test runs.</p>
        </div>

        <div className="testimonials-grid">
          {reviews.map((rev, idx) => (
            <motion.div 
              key={idx} 
              className="testimonial-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <div className="card-top-row">
                <span className="demo-badge font-mono">{rev.label}</span>
                <div className="stars-row">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#FF5F15" color="#FF5F15" />
                  ))}
                </div>
              </div>

              <h3 className="testimonial-title">"{rev.title}"</h3>
              <p className="testimonial-quote">{rev.quote}</p>
              
              <div className="testimonial-author-block">
                <div className="quote-author-bubble">
                  <MessageSquare size={16} className="quote-icon" />
                </div>
                <div>
                  <div className="author-name">{rev.author}</div>
                  <div className="author-role">{rev.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
