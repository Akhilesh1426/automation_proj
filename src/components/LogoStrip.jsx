import React from 'react';
import { motion } from 'framer-motion';
import { 
  Scissors, 
  Stethoscope, 
  Dumbbell, 
  Wrench, 
  Utensils, 
  GraduationCap, 
  Home, 
  Briefcase, 
  Store 
} from 'lucide-react';
import './LogoStrip.css';

const industries = [
  { icon: <Stethoscope size={22} />, name: 'Clinics' },
  { icon: <Utensils size={22} />, name: 'Restaurants' },
  { icon: <Dumbbell size={22} />, name: 'Gyms' },
  { icon: <Home size={22} />, name: 'Real Estate' },
  { icon: <GraduationCap size={22} />, name: 'Coaching' },
  { icon: <Scissors size={22} />, name: 'Salons' },
  { icon: <Briefcase size={22} />, name: 'CA Firms' },
  { icon: <Wrench size={22} />, name: 'Repair Shops' },
  { icon: <Store size={22} />, name: 'Local Stores' }
];

export default function LogoStrip() {
  return (
    <section className="industries-section bg-light">
      <div className="container">
        
        <div className="industries-header">
          <span className="section-eyebrow text-accent font-mono">SECTORS WE SUPPORT</span>
          <h2 className="heading-lg">Built for Local Business Operations</h2>
        </div>

        <motion.div 
          className="industries-grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {industries.map((ind, idx) => (
            <motion.div 
              key={idx} 
              className="industry-card"
              whileHover={{ y: -3, borderColor: 'rgba(255, 95, 21, 0.4)', background: 'rgba(255, 95, 21, 0.02)' }}
              transition={{ duration: 0.2 }}
            >
              <div className="industry-icon text-accent">
                {ind.icon}
              </div>
              <span className="industry-name">{ind.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
