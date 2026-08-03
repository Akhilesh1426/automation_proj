import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarCheck, ShieldCheck, Mail, Phone, Building, User, HelpCircle, Loader2 } from 'lucide-react';
import { bookConsultation } from '../lib/api';
import './ConsultationBooking.css';

export default function ConsultationBooking() {
  const [formData, setFormData] = useState({
    businessName: '',
    ownerName: '',
    phone: '',
    email: '',
    industry: '',
    biggestProblem: '',
    preferredTime: ''
  });

  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError('');
    try {
      await bookConsultation({
        owner_name: formData.ownerName,
        business_name: formData.businessName,
        email: formData.email,
        phone: formData.phone,
        industry: formData.industry,
        biggest_problem: formData.biggestProblem,
        meeting_time: formData.preferredTime,
        session_id: localStorage.getItem('nova-session-id') || null,
        source: 'website',
      });
      setIsSubmitted(true);
      localStorage.removeItem('nova-session-id');
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section bg-light booking-section" id="book-consultation">
      <div className="container booking-container">
        
        <div className="booking-header text-center">
          <span className="section-eyebrow text-accent font-mono">GROW YOUR REVENUE</span>
          <h2 className="heading-lg">Book a Free Consultation</h2>
          <p className="text-lg section-subtitle">Let's audit your current communication flows and outline your custom AI system.</p>
        </div>

        <div className="booking-card-wrapper">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form 
                key="booking-form"
                className="booking-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="form-info-tag font-mono">
                  <ShieldCheck size={14} className="text-accent" />
                  <span>30-minute system call. Zero obligation.</span>
                </div>

                <div className="inputs-grid">
                  {/* Owner Name */}
                  <div className="input-group">
                    <label htmlFor="ownerName"><User size={14} className="label-icon" /> Owner Name</label>
                    <input 
                      type="text" 
                      id="ownerName"
                      name="ownerName" 
                      placeholder="e.g. Sarah Jennings" 
                      value={formData.ownerName}
                      onChange={handleChange}
                      required 
                    />
                  </div>

                  {/* Business Name */}
                  <div className="input-group">
                    <label htmlFor="businessName"><Building size={14} className="label-icon" /> Business Name</label>
                    <input 
                      type="text" 
                      id="businessName"
                      name="businessName" 
                      placeholder="e.g. Bistro Central" 
                      value={formData.businessName}
                      onChange={handleChange}
                      required 
                    />
                  </div>

                  {/* Email */}
                  <div className="input-group">
                    <label htmlFor="email"><Mail size={14} className="label-icon" /> Email Address</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email" 
                      placeholder="e.g. contact@bistro.com" 
                      value={formData.email}
                      onChange={handleChange}
                      required 
                    />
                  </div>

                  {/* Phone */}
                  <div className="input-group">
                    <label htmlFor="phone"><Phone size={14} className="label-icon" /> Mobile Number (WhatsApp-enabled)</label>
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone" 
                      placeholder="e.g. +1 (555) 019-2041" 
                      value={formData.phone}
                      onChange={handleChange}
                      required 
                    />
                  </div>

                  {/* Industry Dropdown */}
                  <div className="input-group">
                    <label htmlFor="industry"><Building size={14} className="label-icon" /> Select Industry</label>
                    <select 
                      id="industry"
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Choose sector...</option>
                      <option value="Restaurant">Restaurant or Cafe</option>
                      <option value="Clinic">Medical Clinic / Dentist</option>
                      <option value="Gym">Gym or Fitness Studio</option>
                      <option value="Real Estate">Real Estate Agency</option>
                      <option value="Coaching">Coaching / Tutoring</option>
                      <option value="Salon">Salon or Spa</option>
                      <option value="CA Firm">CA Firm / Accounting</option>
                      <option value="Repair Shop">Repair Shop</option>
                      <option value="Local Store">Local Retail Store</option>
                      <option value="Other">Other Business</option>
                    </select>
                  </div>

                  {/* Preferred Meeting Slot */}
                  <div className="input-group">
                    <label htmlFor="preferredTime"><CalendarCheck size={14} className="label-icon" /> Preferred Meeting Slot</label>
                    <select 
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Choose time window...</option>
                      <option value="Morning">Morning slots (9:00 AM - 12:00 PM)</option>
                      <option value="Afternoon">Afternoon slots (12:00 PM - 4:00 PM)</option>
                      <option value="Evening">Evening slots (4:00 PM - 7:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Biggest Problem */}
                <div className="input-group full-width">
                  <label htmlFor="biggestProblem"><HelpCircle size={14} className="label-icon" /> Current Biggest Manual Bottleneck</label>
                  <textarea 
                    id="biggestProblem" 
                    name="biggestProblem"
                    rows="3" 
                    placeholder="e.g. We get too many missed calls during rush hours and lose leads, or reminders are currently typed manually by our host..." 
                    value={formData.biggestProblem}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="form-submit-box">
                  {submitError && <p className="form-error" role="alert">{submitError}</p>}
                  <button 
                    type="submit" 
                    className="btn btn-primary w-full form-submit-btn" 
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="spinner icon-margin" /> Scheduling Appointment...
                      </>
                    ) : (
                      'Secure Free Consultation Call'
                    )}
                  </button>
                </div>

              </motion.form>
            ) : (
              <motion.div 
                key="booking-success"
                className="booking-success-card text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="success-icon-wrapper">
                  <CalendarCheck size={48} className="text-accent" />
                </div>
                
                <h3 className="success-headline">Consultation Requested! 🚀</h3>
                
                <div className="success-body">
                  <p>Thank you, <strong>{formData.ownerName}</strong>. We have registered your inquiry details for <strong>{formData.businessName}</strong>.</p>
                  <p>We'll message you at <strong>{formData.phone}</strong> or send email slot confirmations to <strong>{formData.email}</strong> within 24 hours.</p>
                </div>

                <div className="success-footer font-mono">
                  Get ready to put your operations on autopilot.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
