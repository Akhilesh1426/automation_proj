import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Calendar, Zap, Mail, Database, Bell, UserCheck, CheckCircle2 } from 'lucide-react';
import './HeroDiagram.css';

const automationSteps = [
  {
    id: 'whatsapp',
    title: 'Incoming WhatsApp',
    detail: 'Client queries booking options',
    icon: <MessageSquare size={16} />,
    color: '#22c55e', // Green
  },
  {
    id: 'lead',
    title: 'AI Qualified Lead',
    detail: 'Interests and service verified',
    icon: <UserCheck size={16} />,
    color: '#ff5f15', // Copper Orange
  },
  {
    id: 'crm',
    title: 'CRM Updated',
    detail: 'Details logged to database',
    icon: <Database size={16} />,
    color: '#3b82f6', // Blue
  },
  {
    id: 'booking',
    title: 'Appointment Booked',
    detail: 'Google Calendar slot reserved',
    icon: <Calendar size={16} />,
    color: '#a855f7', // Purple
  },
  {
    id: 'notified',
    title: 'Owner Notified',
    detail: 'SMS alert sent to dashboard',
    icon: <Bell size={16} />,
    color: '#ec4899', // Pink
  }
];

export default function HeroDiagram() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % automationSteps.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="complex-diagram-container">
      {/* Central Glass Panel */}
      <motion.div 
        className="central-panel"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="panel-header">
          <div className="live-pill">
            <span className="live-indicator-dot"></span>
            <span>Live Automation Engine</span>
          </div>
          <span className="engine-speed font-mono">0.3s Latency</span>
        </div>
        
        <div className="panel-body">
          {automationSteps.map((step, idx) => {
            const isActive = idx === activeIdx;
            const isCompleted = idx < activeIdx || (activeIdx === 0 && idx === -1); // Simple visual history

            return (
              <div 
                key={step.id} 
                className={`mock-task-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                style={{
                  '--step-color': step.color,
                  '--step-color-glow': `${step.color}33`
                }}
              >
                <div className="task-icon-wrapper" style={{ color: step.color }}>
                  {step.icon}
                </div>
                
                <div className="task-info">
                  <div className="task-headline">
                    <strong>{step.title}</strong>
                    {isCompleted && (
                      <span className="task-done-icon">
                        <CheckCircle2 size={12} fill="#22c55e" color="#050505" />
                      </span>
                    )}
                  </div>
                  <span>{step.detail}</span>
                </div>

                <div className="task-status-badge font-mono">
                  {isActive ? 'Processing...' : isCompleted ? 'Success' : 'Idle'}
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="panel-footer">
          <span className="processing-badge">
            <Zap size={12} fill="currentColor" className="bullet-glow" /> 100% Autonomous custom workflow
          </span>
        </div>
      </motion.div>

      {/* Decorative center connector */}
      <div className="center-connector-glow"></div>
    </div>
  );
}
