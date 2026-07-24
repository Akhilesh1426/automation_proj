import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Stethoscope, Dumbbell, Wrench, Utensils, BookOpen } from 'lucide-react';
import './LogoStrip.css';

const logos = [
  { icon: <Scissors size={24} />, name: 'Salons' },
  { icon: <Stethoscope size={24} />, name: 'Clinics' },
  { icon: <Dumbbell size={24} />, name: 'Gyms' },
  { icon: <Wrench size={24} />, name: 'Repair Shops' },
  { icon: <Utensils size={24} />, name: 'Restaurants' },
  { icon: <BookOpen size={24} />, name: 'Tutors' },
];

export default function LogoStrip() {
  return (
    <div className="logo-strip-section bg-light">
      <motion.div 
        className="container logo-strip-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {logos.map((logo, idx) => (
          <div key={idx} className="logo-item">
            {logo.icon}
            <span className="logo-name">{logo.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
