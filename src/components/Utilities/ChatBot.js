import React, { useState, useEffect, useRef } from 'react';
import './ChatBot.css';

const SearchBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello! I am your Sporty Assistant. 🏟️ How can I help you today?' }
  ]);
  
  const chatEndRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Tooltip Logic: Show every 30s for 5s
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isOpen) { 
        setShowTooltip(true); 
        setTimeout(() => setShowTooltip(false), 5000); 
      }
    }, 30000);
    return () => clearInterval(timer);
  }, [isOpen]);

  // Clear Chat Logic
  const clearChat = (e) => {
    e.stopPropagation();
    setMessages([
      { role: 'bot', text: 'New chat! New beginnings! New opportunities! 🧹 How else can I assist you today?' }
    ]);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);

    // Bot Logic: "Thinking" simulation
    setTimeout(() => {
      const botReply = generateBotResponse(input);
      setMessages(prev => [...prev, botReply]);
    }, 600); 

    setInput('');
  };

  const generateBotResponse = (query) => {
    const cleanInput = query.toLowerCase().trim();
    const sections = document.querySelectorAll('section');
    
    // --- 1. SMALL TALK LOGIC ---
    if (['hi', 'hello', 'hey', 'hii'].includes(cleanInput)) {
      return { role: 'bot', text: 'Hello! 👋 Nice to meet you. Looking for stadiums or recent news?' };
    }
    if (cleanInput.includes('who are you') || cleanInput.includes('your name')) {
      return { role: 'bot', text: 'I am your dedicated Sporty Assistant! 🤖 I can help you navigate the PDY Sports portal.' };
    }
    if (cleanInput.includes('how are you')) {
      return { role: 'bot', text: 'I am fueled up and ready to help! ⚡ How can I assist you?' };
    }
    if (cleanInput.includes('thank')) {
      return { role: 'bot', text: 'Always happy to help an athlete! 🏆' };
    }

    // --- 2. WEBSITE SEARCH LOGIC ---
    let match = null;
    sections.forEach(s => {
      if (s.innerText.toLowerCase().includes(cleanInput)) {
        match = { 
            id: s.id, 
            title: s.querySelector('h1, h2, h3, h4')?.innerText || "that section" 
        };
      }
    });

    if (match) {
      return { 
        role: 'bot', 
        text: `I found some details about "${query}" in the ${match.title} section. Shall we go there?`,
        action: match.id 
      };
    } else {
      return { 
        role: 'bot', 
        text: "I couldn't find a direct match for that. Try asking about 'Stadiums', 'Events', or 'Ministry'!" 
      };
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <div className="search-bot-container">
      {/* Playful Bouncing Tooltip */}
      {showTooltip && !isOpen && (
        <div className="bot-tooltip">
          <span className="wave-emoji">👋</span>
          Need help finding something?
          <div className="tooltip-arrow"></div>
        </div>
      )}

      {/* Launcher Button */}
      <button className="bot-launcher" onClick={() => setIsOpen(!isOpen)}>
        <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-robot'}`}></i>
      </button>

      {/* Unique Asymmetric Chat Box */}
      {isOpen && (
        <div className="search-chat-box shadow-lg">
          <div className="chat-header">
            <div className="header-content">
              <div className="bot-avatar-container">
                <i className="bi bi-robot"></i>
                <span className="online-indicator"></span>
              </div>
              <div className="header-text">
                <h6>Sporty Assistant</h6>
                <p>Always here to help</p>
              </div>
              {/* Clear Chat Button */}
              <button className="clear-chat-btn" onClick={clearChat} title="Clear Conversation">
                <i className="bi bi-trash3"></i>
              </button>
            </div>
          </div>
          
          <div className="chat-window">
            {messages.map((msg, i) => (
              <div key={i} className={`message-bubble ${msg.role}`}>
                {msg.text}
                {msg.action && (
                  <button className="btn-go" onClick={() => scrollToSection(msg.action)}>
                    Explore Section <i className="bi bi-geo-alt-fill"></i>
                  </button>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form className="chat-input-area" onSubmit={handleSendMessage}>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me something..."
              autoFocus
            />            
            <button type="submit" disabled={!input.trim()} className="send-btn">
              <i className="bi bi-send-check-fill"></i>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default SearchBot;