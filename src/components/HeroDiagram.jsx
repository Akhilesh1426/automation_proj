import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Calendar, Zap, Mail, Database } from 'lucide-react';
import './HeroDiagram.css';

export default function HeroDiagram() {
  return (
    <div className="complex-diagram-container">
      {/* Central Glass Panel */}
      <motion.div 
        className="central-panel"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="panel-header">
          <Zap size={16} className="text-accent" />
          <span>Automation Core</span>
        </div>
        
        <div className="panel-body">
          <div className="mock-task">
            <span className="task-dot green"></span>
            <div>
              <strong>Sync Leads to CRM</strong>
              <span>0.3s processing</span>
            </div>
          </div>
          <div className="mock-task">
            <span className="task-dot orange"></span>
            <div>
              <strong>Send WhatsApp Reply</strong>
              <span>In queue...</span>
            </div>
          </div>
          <div className="mock-task">
            <span className="task-dot blue"></span>
            <div>
              <strong>Update Google Calendar</strong>
              <span>Completed</span>
            </div>
          </div>
        </div>
        
        <div className="panel-footer">
          <span className="processing-badge">
            <Zap size={12} fill="currentColor" /> Lightning-fast cloud process
          </span>
        </div>
      </motion.div>

      {/* Outer Nodes (Left side) */}
      <div className="floating-nodes left-nodes">
        <motion.div className="node-wrapper" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <div className="diagram-node-icon"><MessageSquare size={20} /></div>
          <div className="pulse-line right"></div>
        </motion.div>
        <motion.div className="node-wrapper" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
          <div className="diagram-node-icon"><Mail size={20} /></div>
          <div className="pulse-line right"></div>
        </motion.div>
      </div>

      {/* Outer Nodes (Right side) */}
      <div className="floating-nodes right-nodes">
        <motion.div className="node-wrapper" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <div className="pulse-line left"></div>
          <div className="diagram-node-icon"><Calendar size={20} /></div>
        </motion.div>
        <motion.div className="node-wrapper" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
          <div className="pulse-line left"></div>
          <div className="diagram-node-icon"><Database size={20} /></div>
        </motion.div>
      </div>

      {/* Decorative center connector */}
      <div className="center-connector-glow"></div>
    </div>
  );
}
