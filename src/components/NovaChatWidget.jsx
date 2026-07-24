import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import './NovaChatWidget.css';

export default function NovaChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-nova-chat', handleOpen);
    return () => window.removeEventListener('open-nova-chat', handleOpen);
  }, []);

  return (
    <>
      {/* Floating Button */}
      <motion.button
        className="nova-fab"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Talk to Nova"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="nova-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {/* Header */}
            <div className="nova-header">
              <div className="nova-header-info">
                <div className="nova-avatar">N</div>
                <div>
                  <div className="nova-name">Nova</div>
                  <div className="nova-status">
                    <span className="nova-status-dot"></span>
                    AI Automation Consultant
                  </div>
                </div>
              </div>
              <button className="nova-close" onClick={() => setIsOpen(false)}>
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="nova-body">
              <div className="nova-bubble bot">
                <p>👋 Hi! I'm <strong>Nova</strong>, your AI automation consultant.</p>
                <p>Tell me about your business and I'll show you how much time you could save with automation.</p>
              </div>
              <div className="nova-bubble bot">
                <p>What type of business do you run?</p>
                <div className="nova-quick-replies">
                  <button className="nova-chip">🏥 Clinic</button>
                  <button className="nova-chip">💇 Salon</button>
                  <button className="nova-chip">🏋️ Gym</button>
                  <button className="nova-chip">🍽️ Restaurant</button>
                  <button className="nova-chip">🔧 Home Services</button>
                  <button className="nova-chip">📚 Tutoring</button>
                </div>
              </div>
            </div>

            {/* Input */}
            <div className="nova-input-bar">
              <input
                type="text"
                className="nova-input"
                placeholder="Type a message..."
                disabled
              />
              <button className="nova-send" disabled>
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
