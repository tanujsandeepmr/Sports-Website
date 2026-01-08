import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { searchAllPages } from './SearchData'; 
import './ChatBot.css';

const SearchBot = ({ externalQuery, resetExternalQuery }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello! I am your Sporty Assistant. 🏟️ How can I help you today?' }
  ]);
  
  const chatEndRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // --- BOT LOGIC (Searching across Pre-Built Build-Time Index) ---
  const generateBotResponse = useCallback(async (query) => {
    const cleanInput = query.toLowerCase().trim();
    
    // 1. Small Talk
    const greetings = ['hi', 'hello', 'hey', 'hii', 'start'];
    if (greetings.includes(cleanInput)) {
        return { 
          role: 'bot', 
          text: 'Hello Champ! 👋 I can help you find any section across the entire website. Try searching for "Stadium" or "Mission"!' 
        };
    }

    // 2. FETCH AND SEARCH
    try {
      const rawMatches = await searchAllPages(cleanInput);

      if (rawMatches && rawMatches.length > 0) {
        // --- DEDUPLICATION LOGIC ---
        // We use a Map to ensure only one unique section (by ID) is shown
        const uniqueMatchesMap = new Map();
        
        rawMatches.forEach(item => {
          // If we haven't added this section ID yet, add it
          // This prevents "Infrastructure" showing 4 times if the word appears 4 times
          if (!uniqueMatchesMap.has(item.id)) {
            uniqueMatchesMap.set(item.id, item);
          }
        });

        const matches = Array.from(uniqueMatchesMap.values());

        return { 
          role: 'bot', 
          text: `I found ${matches.length} result(s) for "${query}":`,
          actions: matches 
        };
      } else {
        return { 
          role: 'bot', 
          text: `I couldn't find a specific match for "${query}". 😅 Please try different keywords like 'Infrastructure' or 'Events'!` 
        };
      }
    } catch (error) {
      console.error("Search error:", error);
      return { role: 'bot', text: "Oops! I'm having trouble searching right now. Please try again in a moment." };
    }
  }, []);

  // --- SMART JUMP LOGIC ---
  const handleActionClick = (item) => {
    const performScroll = () => {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        element.classList.add('highlight-section');
        setTimeout(() => element.classList.remove('highlight-section'), 2500);
      }
    };

    if (location.pathname !== item.path) {
      navigate(item.path);
      setTimeout(performScroll, 700);
    } else {
      performScroll();
    }
    setIsOpen(false);
  };

  // --- BRIDGE: Listen for Header Search ---
  useEffect(() => {
    const processExternalSearch = async () => {
        if (externalQuery && externalQuery.trim() !== "") {
            setIsOpen(true); 
            const userMsg = { role: 'user', text: externalQuery };
            const botReply = await generateBotResponse(externalQuery);
            setMessages(prev => [...prev, userMsg, botReply]);
            if (resetExternalQuery) resetExternalQuery();
        }
    };
    processExternalSearch();
  }, [externalQuery, resetExternalQuery, generateBotResponse]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isOpen) { 
        setShowTooltip(true); 
        setTimeout(() => setShowTooltip(false), 5000); 
      }
    }, 30000);
    return () => clearInterval(timer);
  }, [isOpen]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    
    const queryToProcess = input;
    setInput('');

    setTimeout(async () => {
      const botReply = await generateBotResponse(queryToProcess);
      setMessages(prev => [...prev, botReply]);
    }, 500); 
  };

  // Helper to format the path display
  const getPageName = (path) => {
    if (path === '/') return 'Home';
    return path.replace('/', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="search-bot-container">
      {showTooltip && !isOpen && (
        <div className="bot-tooltip">
          <span className="wave-emoji">👋</span> Need help?
          <div className="tooltip-arrow"></div>
        </div>
      )}

      <button className="bot-launcher" onClick={() => setIsOpen(!isOpen)}>
        <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-robot'}`}></i>
      </button>

      {isOpen && (
        <div className="search-chat-box shadow-lg">
          <div className="chat-header">
            <div className="header-content">
              <div className="bot-avatar-container">
                <i className="bi bi-robot fs-4"></i>
                <span className="online-indicator"></span>
              </div>
              <div className="ms-2">
                <h6 className="mb-0">Sporty Assistant</h6>
                <p className="mb-0" style={{fontSize: '10px', opacity: 0.8}}>Global Site Search</p>
              </div>
            </div>
          </div>
          
          <div className="chat-window">
            {messages.map((msg, i) => (
              <div key={i} className={`message-bubble ${msg.role}`}>
                {msg.text}
                {msg.actions && (
                  <div className="bot-actions-list mt-2">
                    {msg.actions.map((action, idx) => (
                      <button 
                        key={idx}
                        className="btn-go w-100 mb-2 text-start d-flex justify-content-between align-items-center" 
                        onClick={() => handleActionClick(action)}
                      >
                        <div className="d-flex flex-column">
                          <span className="fw-bold" style={{fontSize: '0.85rem'}}>{action.title}</span>
                          <span style={{fontSize: '0.7rem', opacity: 0.7}}>
                             Location: {getPageName(action.path)} Page
                          </span>
                        </div>
                        <i className="bi bi-geo-alt-fill"></i>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form className="chat-input-area" onSubmit={handleSendMessage}>
            <input 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              placeholder="Type your search here..." 
            />            
            <button type="submit" className="send-btn" disabled={!input.trim()}>
              <i className="bi bi-send-fill"></i>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default SearchBot;