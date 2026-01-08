import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { searchAllPages } from './SearchData'; 
import './ChatBot.css';

const SearchBot = ({ externalQuery, resetExternalQuery }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [input, setInput] = useState('');
  
  const sportyGreetings = [
    'Hello! I am your Sporty Assistant. 🏟️ How can I help you today?',
    'Clock reset! 🕒 Ready for a new round? What are we searching for?',
    'Fresh start! 🏃‍♂️ Let\'s get back on the field. How can I assist?',
    'Clean slate! 🏟️ What can I find for you now, Champ?'
  ];

  const [messages, setMessages] = useState([{ role: 'bot', text: sportyGreetings[0] }]);
  
  const chatEndRef = useRef(null);
  const chatWindowRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // --- PERSONALITY LOGIC ---
  const getPersonalityResponse = (cleanInput) => {
    const personalityMap = [
      {
        keys: ['hi', 'hello', 'hey', 'hii', 'greetings', 'start', 'namaskar', 'vanakam', 'hiya', 'heya', 'sup', 'whatsup', 'vanakkam', 'namaste', 'namasthe'],
        response: "Hello Champ! 👋 I'm ready for the game. I can help you find any section on this site. What are we looking for?"
      },
      {
        keys: ['morning', 'afternoon', 'evening', 'good morning', 'good afternoon', 'good evening'],
        response: "Good day! ☀️ Time for some training? How can I assist your search today?"
      },
      {
        keys: ['how are you', 'hows it going', 'how are things', 'how are u', 'how u', 'watup'],
        response: "I'm in top form! 🏃‍♂️ Just finished my digital warm-ups. How are you doing today?"
      },
      {
        keys: ['thanks', 'thank you', 'thx', 'awesome', 'great', 'cool', 'nice', 'nanri', 'shukriya', 'danyavad'],
        response: "You're welcome! 🏆 Teamwork makes the dream work. Let me know if you need anything else!"
      },
      {
        keys: ['who are you', 'your name', 'what are you'],
        response: "I'm your Sporty Assistant bot! 🤖 Think of me as your digital coach for navigating this website."
      },
      {
        keys: ['bye', 'goodbye', 'see ya', 'take care', 'tata', 'cya', 'later', 'laters', 'bye bye'],
        response: "Catch you later! 👋 Keep training hard and stay active!"
      }
    ];

    for (const item of personalityMap) {
      if (item.keys.some(key => cleanInput.includes(key))) {
        return item.response;
      }
    }
    return null;
  };

  const clearChat = () => {
    if (chatWindowRef.current) {
      chatWindowRef.current.style.opacity = '0';
      chatWindowRef.current.style.transform = 'scale(0.98)';
    }

    setTimeout(() => {
      const randomGreet = sportyGreetings[Math.floor(Math.random() * sportyGreetings.length)];
      setMessages([{ role: 'bot', text: randomGreet }]);
      
      if (chatWindowRef.current) {
        chatWindowRef.current.style.opacity = '1';
        chatWindowRef.current.style.transform = 'scale(1)';
      }
    }, 300);
  };

  const handleScroll = () => {
    if (!chatWindowRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatWindowRef.current;
    setShowScrollBtn(scrollHeight - scrollTop - clientHeight > 100);
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // --- BOT LOGIC (With Sport-Specific Phrases) ---
  const generateBotResponse = useCallback(async (query) => {
    const cleanInput = query.toLowerCase().trim();
    const personalityReply = getPersonalityResponse(cleanInput);
    if (personalityReply) return { role: 'bot', text: personalityReply };

    try {
      const results = await searchAllPages(cleanInput);
      
      if (results && results.length > 0) {
        const uniqueMatchesMap = new Map();
        results.forEach(item => { 
            if (!uniqueMatchesMap.has(item.id)) uniqueMatchesMap.set(item.id, item); 
        });
        
        const matches = Array.from(uniqueMatchesMap.values());
        const isFuzzy = !matches[0].isExact;

        // SUCCESS PHRASES
        const successPhrases = [
          `Goal! ⚽ I found ${matches.length} result(s) for "${query}":`,
          `It's a Six! 🏏 Found ${matches.length} matching area(s):`,
          `Slam Dunk! 🏀 Check out these ${matches.length} result(s):`,
          `Touchdown! 🏈 I've located ${matches.length} section(s) for you:`,
          `Ace! 🎾 Found exactly what you need in ${matches.length} place(s):`
        ];

        // FUZZY PHRASES
        const fuzzyPhrases = [
          `Close call! 🚩 No exact match for "${query}", but did you mean these?`,
          `Reviewing the replay... 📺 I found these similar results:`,
          `Outside edge! 🏏 No direct hit for "${query}", but try these:`
        ];

        const responseText = isFuzzy 
          ? fuzzyPhrases[Math.floor(Math.random() * fuzzyPhrases.length)]
          : successPhrases[Math.floor(Math.random() * successPhrases.length)];

        return { 
          role: 'bot', 
          text: responseText,
          actions: matches 
        };
      } else {
        // FAIL PHRASES
        const failPhrases = [
          `Swing and a miss! ⚾ I couldn't find anything for "${query}".`,
          `Clean Bowled! 🏏 No results for "${query}".`,
          `Offside! 🏁 I couldn't find a match for that query.`,
          `Double Fault! 🎾 No sections found for "${query}".`,
          `Shot Clock Violation! 🏀 No matches found this time.`
        ];

        return { 
          role: 'bot', 
          text: `${failPhrases[Math.floor(Math.random() * failPhrases.length)]} Try keywords like 'Mission' or 'Events'.` 
        };
      }
    } catch (error) {
      return { role: 'bot', text: "Technical timeout! 🛑 Having trouble searching right now." };
    }
  }, []);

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

  useEffect(() => {
    const processExternalSearch = async () => {
        if (externalQuery && externalQuery.trim() !== "") {
            setIsOpen(true); 
            const userMsg = { role: 'user', text: externalQuery };
            setMessages(prev => [...prev, userMsg]);
            setIsTyping(true);
            const botReply = await generateBotResponse(externalQuery);
            setTimeout(() => {
                setMessages(prev => [...prev, botReply]);
                setIsTyping(false);
                if (resetExternalQuery) resetExternalQuery();
            }, 800);
        }
    };
    processExternalSearch();
  }, [externalQuery, resetExternalQuery, generateBotResponse]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    const queryToProcess = input;
    setInput('');
    setIsTyping(true);
    setTimeout(async () => {
      const botReply = await generateBotResponse(queryToProcess);
      setMessages(prev => [...prev, botReply]);
      setIsTyping(false);
    }, 1000); 
  };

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
          <div className="chat-header d-flex justify-content-between align-items-center">
            <div className="header-content d-flex align-items-center">
              <div className="bot-avatar-container">
                <i className="bi bi-robot fs-4"></i>
                <span className="online-indicator"></span>
              </div>
              <div className="ms-3 header-text">
                <h6 className="mb-0">Sporty Assistant</h6>
                <p className="mb-0">Global Site Search</p>
              </div>
            </div>
            <button className="clear-chat-btn" onClick={clearChat} title="Reset Conversation">
                <i className="bi bi-trash-fill"></i>
                <span className="btn-glow"></span>
            </button>
          </div>
          
          <div className="chat-window" ref={chatWindowRef} onScroll={handleScroll}>
            {messages.map((msg, i) => (
              <div key={i} className={`message-bubble ${msg.role}`}>
                {msg.text}
                {msg.actions && (
                  <div className="bot-actions-list mt-2">
                    {msg.actions.map((action, idx) => (
                      <button 
                        key={idx}
                        className="btn-go w-100" 
                        onClick={() => handleActionClick(action)}
                      >
                        <div className="d-flex flex-column text-start">
                          <span className="fw-bold">{action.title}</span>
                          <span className="location-tag">
                              Location: {getPageName(action.path)}
                          </span>
                        </div>
                        <i className="bi bi-chevron-right"></i>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="message-bubble bot typing">
                <div className="typing-dots">
                    <span></span><span></span><span></span>
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />

            {showScrollBtn && (
                <button className="scroll-to-bottom-btn" onClick={scrollToBottom}>
                    <i className="bi bi-arrow-down"></i>
                </button>
            )}
          </div>

          <form className="chat-input-area" onSubmit={handleSendMessage}>
            <input 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              placeholder="Type your search here..." 
            />            
            <button type="submit" className="send-btn" disabled={!input.trim() || isTyping}>
              <i className="bi bi-send-fill"></i>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default SearchBot;