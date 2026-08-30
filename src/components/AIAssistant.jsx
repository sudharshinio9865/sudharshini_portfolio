import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaTimes, FaPaperPlane, FaUser } from 'react-icons/fa';
import { BsStars } from 'react-icons/bs';
import { aiKnowledgeBase, personalInfo } from '../data/data';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: `Hi there! 👋 I'm **SudhaBot**, Sudharshini's AI Assistant. How can I help you explore her AI projects, technical skills, or background today?`,
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickPrompts = [
    "Tell me about her AI projects",
    "What are her core tech skills?",
    "Educational background & CGPA?",
    "How can I contact or hire her?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend) => {
    const query = (textToSend || inputVal).trim();
    if (!query) return;

    // Add user message
    const newMessages = [...messages, { sender: 'user', text: query }];
    setMessages(newMessages);
    setInputVal('');
    setIsTyping(true);

    setTimeout(() => {
      // Find best match in knowledge base
      const lowerQ = query.toLowerCase();
      let matchedAnswer = null;

      for (const item of aiKnowledgeBase) {
        if (item.keywords.some((kw) => lowerQ.includes(kw))) {
          matchedAnswer = item.answer;
          break;
        }
      }

      if (!matchedAnswer) {
        if (lowerQ.includes('hello') || lowerQ.includes('hi') || lowerQ.includes('hey')) {
          matchedAnswer = `Hello! Great to connect with you. Ask me anything about Sudharshini's Deep Learning & Machine Learning projects, coursework at Kongu Engineering College, technical stack, or how to get in touch!`;
        } else if (lowerQ.includes('resume') || lowerQ.includes('cv')) {
          matchedAnswer = `You can download Sudharshini's full resume directly via the **Download Resume** button in the Hero or Resume section, or reach out at ${personalInfo.email}.`;
        } else {
          matchedAnswer = `I'd love to help with that! Sudharshini specializes in **Deep Learning, Generative AI, Data Analytics, and Full Stack Web Development**. Feel free to ask about her **Projects**, **Skills**, **Education**, or **Contact details**!`;
        }
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: matchedAnswer }]);
      setIsTyping(false);
    }, 450);
  };

  return (
    <div className="ai-assistant-wrapper">
      {/* Floating Toggle Button */}
      <motion.button
        className={`ai-assistant-toggle ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Assistant"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="toggle-inner">
          {isOpen ? <FaTimes /> : <FaRobot />}
          {!isOpen && <span className="ai-badge-pulse" />}
        </div>
        {!isOpen && (
          <span className="ai-tooltip">Ask SudhaBot AI</span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="ai-chat-window glow-card"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            {/* Header */}
            <div className="chat-header">
              <div className="chat-avatar">
                <FaRobot />
                <span className="online-dot" />
              </div>
              <div className="chat-title-group">
                <h4>SudhaBot</h4>
                <p>Portfolio AI Assistant • Active</p>
              </div>
              <button
                className="chat-close-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <FaTimes />
              </button>
            </div>

            {/* Messages Body */}
            <div className="chat-body">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`chat-msg ${msg.sender === 'user' ? 'user-msg' : 'bot-msg'}`}
                >
                  <div className="msg-icon">
                    {msg.sender === 'user' ? <FaUser /> : <FaRobot />}
                  </div>
                  <div className="msg-bubble">
                    <p style={{ whiteSpace: 'pre-line' }}>{msg.text}</p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="chat-msg bot-msg typing-msg">
                  <div className="msg-icon">
                    <FaRobot />
                  </div>
                  <div className="msg-bubble typing-bubble">
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="chat-prompts">
              {quickPrompts.map((prompt, i) => (
                <button
                  key={i}
                  className="prompt-chip"
                  onClick={() => handleSend(prompt)}
                >
                  <BsStars style={{ fontSize: '0.75rem', color: '#d946ef' }} />
                  <span>{prompt}</span>
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              className="chat-footer"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              <input
                type="text"
                placeholder="Ask about skills, projects, or background..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
              />
              <button type="submit" className="chat-send-btn" disabled={!inputVal.trim()} aria-label="Send message">
                <FaPaperPlane />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIAssistant;
