import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, CalendarCheck, RefreshCw } from 'lucide-react';
import { answerNovaQuestion, createNovaSession } from '../lib/api';
import './NovaChatWidget.css';

const WELCOME = 'Hi! I am Nova, your AI automation consultant. I help businesses unlock hidden profits by automating communications.';

export default function NovaChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [chatHistory, isOpen, isLoading]);

  const startSurvey = async () => {
    setIsLoading(true);
    setError('');
    try {
      const session = await createNovaSession();
      setSessionId(session.session_id);
      localStorage.setItem('nova-session-id', session.session_id);
      setActiveQuestion({ id: session.question_id, choices: session.choices });
      setChatHistory([
        { sender: 'bot', text: WELCOME },
        { sender: 'bot', text: session.question_text },
      ]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-nova-chat', handleOpen);
    return () => window.removeEventListener('open-nova-chat', handleOpen);
  }, []);

  useEffect(() => {
    if (isOpen && !sessionId && !isLoading) startSurvey();
  }, [isOpen]);

  const handleSelectChip = async (choice) => {
    if (!sessionId || !activeQuestion || isLoading) return;
    const questionId = activeQuestion.id;
    setChatHistory((history) => [...history, { sender: 'user', text: choice }]);
    setActiveQuestion(null);
    setIsLoading(true);
    setError('');
    try {
      const result = await answerNovaQuestion({
        session_id: sessionId,
        question_id: questionId,
        selected_answer: choice,
      });
      if (result.completed) {
        setChatHistory((history) => [
          ...history,
          { sender: 'bot', text: 'Analysis completed. Here is your custom automation report:' },
          { sender: 'bot-report', hours: result.estimated_hours, automations: result.recommended_services },
        ]);
      } else {
        setActiveQuestion({ id: result.next_question_id, choices: result.choices });
        setChatHistory((history) => [...history, { sender: 'bot', text: result.next_question_text }]);
      }
    } catch (requestError) {
      setError(requestError.message);
      setActiveQuestion({ id: questionId, choices: activeQuestion.choices });
    } finally {
      setIsLoading(false);
    }
  };

  const restartSurvey = () => {
    setSessionId(null);
    setActiveQuestion(null);
    setChatHistory([]);
    localStorage.removeItem('nova-session-id');
    startSurvey();
  };

  const handleBookConsultation = () => {
    setIsOpen(false);
    setTimeout(() => document.getElementById('book-consultation')?.scrollIntoView({ behavior: 'smooth' }), 300);
  };

  return (
    <>
      <motion.button className="nova-fab" onClick={() => setIsOpen(!isOpen)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} aria-label="Talk to Nova">
        {isOpen ? <X size={22} /> : <MessageSquare size={22} className="fab-glow" />}
      </motion.button>
      <AnimatePresence>
        {isOpen && (
          <motion.div className="nova-panel" initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.95 }} transition={{ duration: 0.25, ease: 'easeOut' }}>
            <div className="nova-header">
              <div className="nova-header-info"><div className="nova-avatar">N</div><div><div className="nova-name font-mono">Nova Core</div><div className="nova-status"><span className="nova-status-dot" />AI Ops Audit Agent</div></div></div>
              <div className="nova-header-actions"><button className="nova-refresh-btn" onClick={restartSurvey} title="Restart survey"><RefreshCw size={14} /></button><button className="nova-close" onClick={() => setIsOpen(false)} aria-label="Close chat"><X size={16} /></button></div>
            </div>
            <div className="nova-body" ref={bodyRef}>
              {chatHistory.map((msg, index) => msg.sender === 'bot-report' ? (
                <div key={index} className="nova-bubble report-card">
                  <h4 className="report-card-title">Weekly Automation Impact</h4>
                  <div className="estimated-savings"><span className="savings-hours">{msg.hours}</span><span className="savings-label">ESTIMATED TIME SAVED / WEEK</span></div>
                  <div className="suggested-list"><span className="suggested-hdr font-mono">RECOMMENDED AGENTS:</span><ul>{msg.automations.map((automation) => <li key={automation}>{automation}</li>)}</ul></div>
                  <button className="btn btn-primary btn-small w-full report-btn" onClick={handleBookConsultation}><CalendarCheck size={14} className="icon-margin" /> Book Audit Call</button>
                </div>
              ) : <div key={index} className={`nova-bubble-row ${msg.sender}`}><div className={`nova-bubble ${msg.sender}`}><p>{msg.text}</p></div></div>)}
              {error && <div className="nova-bubble-row bot"><div className="nova-bubble bot"><p>{error}</p></div></div>}
            </div>
            <div className="nova-chips-area">
              {activeQuestion?.choices?.length ? <div className="chips-scroller">{activeQuestion.choices.map((choice) => <button key={choice} className="nova-chip-button" onClick={() => handleSelectChip(choice)} disabled={isLoading}>{choice}</button>)}</div> : isLoading && <div className="nova-busy-indicator font-mono"><span className="chat-dot-bounce" /><span>Nova is thinking...</span></div>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
