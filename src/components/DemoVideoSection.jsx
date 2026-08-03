import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Cpu, Database, CheckCircle2 } from 'lucide-react';
import './DemoVideoSection.css';

const SIMULATION_TIMELINE = [
  // 1. Initial State
  {
    chat: [],
    logs: [],
    flowHighlight: null,
    statusText: 'System idle... awaiting call'
  },
  // 2. Incoming whatsapp
  {
    chat: [{ sender: 'user', text: 'Hey, do you have table slots for tonight?' }],
    logs: ['[API] Incoming WhatsApp message from +1 (555) 0192'],
    flowHighlight: 'whatsapp',
    statusText: 'Incoming message received'
  },
  // 3. AI Replies
  {
    chat: [
      { sender: 'user', text: 'Hey, do you have table slots for tonight?' },
      { sender: 'bot', text: 'Hi! 🍽️ Yes, we have slots at 6:30 PM and 8:30 PM. How many guests?' }
    ],
    logs: [
      '[API] Incoming WhatsApp message from +1 (555) 0192',
      '[AI] Nova evaluated intent: RESERVATION_INQUIRY',
      '[AI] Querying database: Available tables tonight...',
      '[API] Sent message reply via WhatsApp Cloud API'
    ],
    flowHighlight: 'ai',
    statusText: 'AI agent replying...'
  },
  // 4. User replies
  {
    chat: [
      { sender: 'user', text: 'Hey, do you have table slots for tonight?' },
      { sender: 'bot', text: 'Hi! 🍽️ Yes, we have slots at 6:30 PM and 8:30 PM. How many guests?' },
      { sender: 'user', text: '4 guests please. 8:30 works.' }
    ],
    logs: [
      '[API] Incoming WhatsApp message from +1 (555) 0192',
      '[AI] Nova evaluated intent: RESERVATION_INQUIRY',
      '[AI] Querying database: Available tables tonight...',
      '[API] Sent message reply via WhatsApp Cloud API',
      '[API] Incoming reply confirmation'
    ],
    flowHighlight: 'whatsapp',
    statusText: 'Scheduling confirmations'
  },
  // 5. Booking & Syncing
  {
    chat: [
      { sender: 'user', text: 'Hey, do you have table slots for tonight?' },
      { sender: 'bot', text: 'Hi! 🍽️ Yes, we have slots at 6:30 PM and 8:30 PM. How many guests?' },
      { sender: 'user', text: '4 guests please. 8:30 works.' },
      { sender: 'bot', text: 'Perfect! Booking tables for 4 at 8:30 PM. See you tonight! 🍷' }
    ],
    logs: [
      '[API] Incoming WhatsApp message from +1 (555) 0192',
      '[AI] Nova evaluated intent: RESERVATION_INQUIRY',
      '[AI] Querying database: Available tables tonight...',
      '[API] Sent message reply via WhatsApp Cloud API',
      '[API] Incoming reply confirmation',
      '[DATABASE] Locking table seat #14 (Bistro Core Database)',
      '[CRM] Synced customer contact to HubSpot CRM',
      '[CALENDAR] Google Calendar reservation created at 8:30 PM'
    ],
    flowHighlight: 'sync',
    statusText: 'Syncing backend databases...'
  },
  // 6. Owner alerted
  {
    chat: [
      { sender: 'user', text: 'Hey, do you have table slots for tonight?' },
      { sender: 'bot', text: 'Hi! 🍽️ Yes, we have slots at 6:30 PM and 8:30 PM. How many guests?' },
      { sender: 'user', text: '4 guests please. 8:30 works.' },
      { sender: 'bot', text: 'Perfect! Booking tables for 4 at 8:30 PM. See you tonight! 🍷' }
    ],
    logs: [
      '[API] Incoming WhatsApp message from +1 (555) 0192',
      '[AI] Nova evaluated intent: RESERVATION_INQUIRY',
      '[AI] Querying database: Available tables tonight...',
      '[API] Sent message reply via WhatsApp Cloud API',
      '[API] Incoming reply confirmation',
      '[DATABASE] Locking table seat #14 (Bistro Core Database)',
      '[CRM] Synced customer contact to HubSpot CRM',
      '[CALENDAR] Google Calendar reservation created at 8:30 PM',
      '[DISPATCH] Push SMS dispatch sent to Bistro General Manager'
    ],
    flowHighlight: 'done',
    statusText: 'Core workflow completed!'
  }
];

export default function DemoVideoSection() {
  const [timelineIdx, setTimelineIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimelineIdx((prev) => (prev + 1) % SIMULATION_TIMELINE.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const state = SIMULATION_TIMELINE[timelineIdx];

  return (
    <section className="section demo-video-section bg-light">
      <div className="container">
        
        <div className="demo-video-header text-center">
          <span className="section-eyebrow text-accent font-mono">LIVE DEMONSTRATION</span>
          <h2 className="heading-lg">See AI Automation in Action</h2>
          <p className="text-lg section-subtitle">Watch how the system answers inquiries, updates platforms, and schedules bookings automatically.</p>
        </div>

        <div className="demo-video-grid">
          
          {/* Left Column: Flow Details */}
          <div className="demo-video-details">
            <h3 className="demo-flow-title">Hands-off Customer Management</h3>
            <p className="demo-flow-desc">
              When a client sends a message, our custom agent triggers a responsive sequence. It runs database inquiries, writes calendar cards, and syncs platforms in fractions of a second.
            </p>

            <div className="tech-stack-indicator">
              <span className="font-mono stack-header">CONNECTED IN MINUTES:</span>
              <div className="stack-chips-group">
                <span className="stack-chip">WhatsApp Cloud</span>
                <span className="stack-chip">Google Calendar</span>
                <span className="stack-chip">HubSpot/Salesforce</span>
                <span className="stack-chip">Slack/SMS API</span>
              </div>
            </div>

            <div className="demo-logs-subpanel">
              <div className="logs-header font-mono">
                <span className="logs-spinner"></span>
                <span>Active API Engine Console Logs</span>
              </div>
              <div className="logs-wrapper font-mono">
                {state.logs.length === 0 ? (
                  <p className="empty-log-line">Listening for incoming payload requests...</p>
                ) : (
                  state.logs.map((log, lIdx) => (
                    <motion.p 
                      key={lIdx} 
                      className="log-line-item"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {log}
                    </motion.p>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic iPhone + Nodes Diagram */}
          <div className="demo-video-visualizer">
            
            {/* Embedded Smartphone Mock */}
            <div className="iPhone-mockup-frame">
              <div className="iPhone-camera-island"></div>
              
              <div className="iPhone-screen-area">
                <div className="iPhone-chat-header">
                  <div className="bot-head-avatar">AI</div>
                  <div>
                    <div className="bot-head-title">Bistro Auto-Agent</div>
                    <div className="bot-head-sub font-mono">{state.statusText}</div>
                  </div>
                </div>

                <div className="iPhone-chat-body">
                  <AnimatePresence>
                    {state.chat.map((msg, mIdx) => (
                      <motion.div 
                        key={mIdx}
                        className={`mock-bubble-wrapper ${msg.sender}`}
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className={`mock-chat-bubble ${msg.sender}`}>
                          <p>{msg.text}</p>
                          <span className="mock-chat-time font-mono">8:30 PM</span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Dynamic Diagram Nodes Overlay (Desktop only) */}
            <div className="api-diagram-connections">
              <div className={`api-node-bubble ${state.flowHighlight === 'whatsapp' ? 'active' : ''}`}>
                <MessageSquare size={18} />
                <span className="font-mono label">WhatsApp API</span>
              </div>
              <div className={`api-node-bubble ${state.flowHighlight === 'ai' ? 'active font-glow' : ''}`}>
                <Cpu size={18} />
                <span className="font-mono label">Nova Agent Core</span>
              </div>
              <div className={`api-node-bubble ${state.flowHighlight === 'sync' ? 'active' : ''}`}>
                <Database size={18} />
                <span className="font-mono label">CRM Updated</span>
              </div>
              <div className={`api-node-bubble ${state.flowHighlight === 'done' ? 'active success' : ''}`}>
                <CheckCircle2 size={18} />
                <span className="font-mono label">Booking Confirmed</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
