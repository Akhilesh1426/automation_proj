import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCheck, X, Zap, Play, Sparkles } from 'lucide-react';
import './ProofOfWorkSection.css';

const demoTemplates = {
  restaurant: {
    title: 'Restaurant Reservation Bot',
    metric: '+35% table fill rate',
    steps: [
      {
        sender: 'bot',
        text: 'Hi there! 🍽️ Ready to book a table at Bistro Bistro? For how many guests?'
      },
      {
        sender: 'user-choices',
        choices: ['2 guests', '4 guests', '6+ guests']
      },
      {
        sender: 'bot',
        text: 'Great! We have spots available tomorrow at 7:00 PM or 8:30 PM. What works best?'
      },
      {
        sender: 'user-choices',
        choices: ['7:00 PM', '8:30 PM']
      },
      {
        sender: 'bot',
        text: 'Perfect. Locking in your reservation. What name should we put it under?'
      },
      {
        sender: 'user-choices',
        choices: ['John Doe', 'Jane Smith']
      },
      {
        sender: 'bot',
        text: 'Awesome, you\'re confirmed! Tomorrow at 8:30 PM for 4 guests under Jane Smith. See you then! 🎉',
        systemLogs: [
          'Table reserved in Resy CRM (+0.2s)',
          'Host notified via tablet dashboard',
          'WhatsApp reminder scheduled - 2h prior'
        ]
      }
    ]
  },
  clinic: {
    title: 'Clinic Appointment Scheduler',
    metric: '-40% no-shows achieved',
    steps: [
      {
        sender: 'bot',
        text: 'Welcome to Peak Dental. 🦷 Are you booking a checkup, cleaning, or a specific treatment?'
      },
      {
        sender: 'user-choices',
        choices: ['Routine Cleaning', 'Tooth Ache', 'Other']
      },
      {
        sender: 'bot',
        text: 'Got it. Which doctor would you prefer to schedule with?'
      },
      {
        sender: 'user-choices',
        choices: ['Dr. Susan (Next: Mon 10 AM)', 'Dr. Alan (Next: Tue 2 PM)']
      },
      {
        sender: 'bot',
        text: 'Dr. Susan is selected for Monday at 10:00 AM. Should we book this slot?'
      },
      {
        sender: 'user-choices',
        choices: ['Yes, book it', 'Show back-up slots']
      },
      {
        sender: 'bot',
        text: 'Excellent! Your appointment is successfully booked. Looking forward to seeing you. General reminders will be sent 24h prior.',
        systemLogs: [
          'Google Calendar updated (+0.1s)',
          'Insurance pre-qualifier email sent',
          'Staff sheet synced'
        ]
      }
    ]
  },
  leads: {
    title: 'Contractor Lead Qualifier',
    metric: '100% fast response rate',
    steps: [
      {
        sender: 'bot',
        text: 'Hey! Ready to upgrade your home? 🏡 What service do you need a quote for today?'
      },
      {
        sender: 'user-choices',
        choices: ['Interior Painting', 'Deck Staining', 'Drywall Repair']
      },
      {
        sender: 'bot',
        text: 'Awesome. What is the approximate size of the project area?'
      },
      {
        sender: 'user-choices',
        choices: ['Under 1,000 sq ft', '1,000 - 3,000 sq ft', '3,000+ sq ft']
      },
      {
        sender: 'bot',
        text: 'Understood. When are you looking to begin operations?'
      },
      {
        sender: 'user-choices',
        choices: ['Right Away (ASAP)', 'Within 1 Month', 'Just researching']
      },
      {
        sender: 'bot',
        text: 'Perfect. We\'ve generated a custom estimate template. An inspector will call you shortly to confirm.',
        systemLogs: [
          'Lead logged to HubSpot: "Drywall, ASAP, Med size"',
          'Lead score: 92/100 (HIGH INTENT)',
          'Slack dispatch ping to field estimator'
        ]
      }
    ]
  }
};

export default function ProofOfWorkSection() {
  const [activeDemoKey, setActiveDemoKey] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [chatHistory, setChatHistory] = useState([]);
  const [logs, setLogs] = useState([]);

  const startDemo = (key) => {
    setActiveDemoKey(key);
    setCurrentStep(0);
    const initialText = demoTemplates[key].steps[0];
    setChatHistory([initialText]);
    setLogs([]);
  };

  const handleChoiceSelect = (choice) => {
    const template = demoTemplates[activeDemoKey];
    
    // Add user answer bubble
    const userMessage = { sender: 'user', text: choice };
    const historyWithUser = [...chatHistory, userMessage];
    setChatHistory(historyWithUser);

    // Track steps
    const nextBotIdx = currentStep + 2; 
    
    if (nextBotIdx < template.steps.length) {
      setTimeout(() => {
        const nextBotMsg = template.steps[nextBotIdx];
        setChatHistory((prev) => [...prev, nextBotMsg]);
        setCurrentStep(nextBotIdx);
        
        // If final block has logs, show them
        if (nextBotMsg.systemLogs) {
          setLogs(nextBotMsg.systemLogs);
        }
      }, 700);
    }
  };

  const closeDemo = () => {
    setActiveDemoKey(null);
    setChatHistory([]);
    setLogs([]);
  };

  return (
    <section className="section bg-dark bg-tech-dots pow-section">
      <div className="container">
        
        <div className="pow-header text-center">
          <span className="section-eyebrow text-accent font-mono">DEMOS IN ACTION</span>
          <h2 className="heading-lg">Test Drive Our AI Assistants</h2>
          <p className="text-lg section-subtitle">Try these mock simulations to see how prospects interact with custom workflow bots.</p>
        </div>

        <div className="pow-grid">
          {/* Card 1: Restaurant */}
          <div className="pow-card-demo">
            <div className="pow-card-badge font-mono text-accent">RESTAURANT BOT</div>
            <h3 className="pow-card-title">Reservation & Host Assistant</h3>
            <p className="pow-card-desc">Answers FAQs, books tables on WhatsApp, qualifiers guest numbers, and confirms scheduling in OpenTable.</p>
            <div className="pow-card-stat text-accent font-mono">{demoTemplates.restaurant.metric}</div>
            <button className="btn btn-secondary w-full" onClick={() => startDemo('restaurant')}>
              <Play size={14} className="icon-margin" /> Try Live Demo
            </button>
          </div>

          {/* Card 2: Clinic */}
          <div className="pow-card-demo">
            <div className="pow-card-badge font-mono text-accent">CLINIC BOT</div>
            <h3 className="pow-card-title">Patient Booking Scheduler</h3>
            <p className="pow-card-desc">Routes appointments based on doctor calendars, verifies intent, and fires confirmation notices dynamically.</p>
            <div className="pow-card-stat text-accent font-mono">{demoTemplates.clinic.metric}</div>
            <button className="btn btn-secondary w-full" onClick={() => startDemo('clinic')}>
              <Play size={14} className="icon-margin" /> Try Live Demo
            </button>
          </div>

          {/* Card 3: Leads */}
          <div className="pow-card-demo">
            <div className="pow-card-badge font-mono text-accent">HOME SERVICES BOT</div>
            <h3 className="pow-card-title">Lead Qualification Pipeline</h3>
            <p className="pow-card-desc">Asks job details, estimates square footage, checks urgencies, and logs hot leads directly to CRM databases.</p>
            <div className="pow-card-stat text-accent font-mono">{demoTemplates.leads.metric}</div>
            <button className="btn btn-secondary w-full" onClick={() => startDemo('leads')}>
              <Play size={14} className="icon-margin" /> Try Live Demo
            </button>
          </div>
        </div>
      </div>

      {/* Simulator Popup Modal */}
      <AnimatePresence>
        {activeDemoKey && (
          <div className="modal-overlay">
            <motion.div 
              className="modal-box"
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <div className="modal-header">
                <div className="modal-title-area">
                  <span className="live-tag font-mono">SIMULATION RUNNING</span>
                  <h3>{demoTemplates[activeDemoKey].title}</h3>
                </div>
                <button className="close-modal-btn" onClick={closeDemo}>
                  <X size={20} />
                </button>
              </div>

              <div className="modal-body-split">
                
                {/* Chat window column */}
                <div className="phone-screen-simulator">
                  <div className="phone-header">
                    <div className="phone-avatar">N</div>
                    <div>
                      <div className="phone-chat-title">Nova Assistant</div>
                      <div className="phone-status font-mono">Agent Active</div>
                    </div>
                  </div>

                  <div className="phone-chat-body">
                    {chatHistory.map((msg, index) => {
                      if (msg.sender === 'user-choices') {
                        return null; // Don't render choice rules inside conversation bubbles
                      }
                      return (
                        <div key={index} className={`chat-row ${msg.sender}`}>
                          <div className={`chat-msg-bubble ${msg.sender}`}>
                            <p>{msg.text}</p>
                            <span className="chat-time-tag font-mono">
                              10:0{index} AM
                              {msg.sender === 'user' && <CheckCheck size={12} className="read-tick" />}
                            </span>
                          </div>
                        </div>
                      );
                    })}

                    {/* Render Choices if it is user's turn */}
                    {demoTemplates[activeDemoKey].steps[currentStep + 1] && 
                     demoTemplates[activeDemoKey].steps[currentStep + 1].sender === 'user-choices' && (
                      <motion.div 
                        className="choices-container"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <p className="pick-option-label font-mono">Select a message option:</p>
                        <div className="choices-list">
                          {demoTemplates[activeDemoKey].steps[currentStep + 1].choices.map((choice, i) => (
                            <button 
                              key={i} 
                              className="chat-choice-chip"
                              onClick={() => handleChoiceSelect(choice)}
                            >
                              {choice}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Automation Log column (on the right) */}
                <div className="pipeline-log-viewer">
                  <div className="log-panel-header">
                    <Zap size={14} className="text-accent" />
                    <span className="font-mono">Background System Logs</span>
                  </div>

                  <div className="log-entries">
                    {logs.length === 0 ? (
                      <div className="empty-logs font-mono">
                        <span className="pulse-circle"></span>
                        Waiting for conversational inputs to trigger CRM updates...
                      </div>
                    ) : (
                      <div className="log-list">
                        <div className="log-success-header font-mono">
                          <Sparkles size={14} className="text-accent" /> ACTION COMPLETE
                        </div>
                        {logs.map((log, i) => (
                          <motion.div 
                            key={i} 
                            className="log-line font-mono"
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: i * 0.15 }}
                          >
                            <span className="green-checkmark">✔</span> {log}
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  {logs.length > 0 && (
                    <motion.div 
                      className="log-cta-box"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                    >
                      <p>Wants a custom flow like this engineered for your firm?</p>
                      <button 
                        className="btn btn-primary btn-small w-full"
                        onClick={() => {
                          closeDemo();
                          document.getElementById('book-consultation')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        Book Free Consultation
                      </button>
                    </motion.div>
                  )}
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
