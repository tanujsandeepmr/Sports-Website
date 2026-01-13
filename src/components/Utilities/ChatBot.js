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
    'Hello! To find something, please type ONLY the keyword (e.g., "Stadium", "Events"). I will take you there instantly. 🏟️',
    'Ready for a keyword! 🤖 Type what you are looking for. Skip the full sentences for faster results! 🏃‍♂️',
    'Direct Search Mode Active. 🏟️ Type a keyword and I will provide the shortcut. No fillers needed!',
    'Direct Jump Active! 🤖 Type the thing you want to find and I will take you there.'
  ];

  const [messages, setMessages] = useState([{ role: 'bot', text: sportyGreetings[0] }]);
  
  const chatEndRef = useRef(null);
  const chatWindowRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // --- UPDATED TOOLTIP TIMER LOGIC ---
  useEffect(() => {
    // If the chat is already open, ensure tooltip is off and stop timers
    if (isOpen) {
      setShowTooltip(false);
      return;
    }

    // Function to trigger the pop-up
    const triggerPopUp = () => {
      setShowTooltip(true);
      
      // Auto-hide the tooltip after exactly 5 seconds
      setTimeout(() => {
        setShowTooltip(false);
      }, 5000);
    };

    // Initial nudge 5 seconds after page load
    const initialNudge = setTimeout(triggerPopUp, 5000);

    // Set interval to repeat every 30 seconds
    const interval = setInterval(triggerPopUp, 30000);

    return () => {
      clearTimeout(initialNudge);
      clearInterval(interval);
    };
  }, [isOpen]);

  // --- REFINED PERSONALITY LOGIC (Strict Whole-Word Matching) ---
  const getPersonalityResponse = (cleanInput) => {
    const words = cleanInput.toLowerCase().split(/\W+/);
    
    const personalityMap = [
      {
        keys: ['hi', 'hello', 'hey', 'hii', 'greetings', 'start', 'namaskar', 'vanakam', 'vanakkam', 'namaste', 'hola'],
        response: "Hello Champ! 👋 Type ONLY the keyword or section (e.g., 'Stadium') and I'll take you there!"
      },
      {
        keys: ['morning', 'afternoon', 'evening', 'good morning', 'good afternoon', 'good evening'],
        response: "Good day! ☀️ How can I assist your search today? Keywords work best!"
      },
      {
        keys: ['how are you', 'hows it going', 'how are u', 'how u', 'watup', 'how are things'],
        response: "I'm in top form! 🏃‍♂️ Just finished my digital warm-ups. What are we looking for today?"
      },
      {
        keys: ['thanks', 'thank you', 'thx', 'awesome', 'great', 'cool', 'nice', 'ty'],
        response: "You're welcome! 🏆 Teamwork makes the dream work. Type another keyword to find more!"
      }
    ];

    for (const item of personalityMap) {
      if (item.keys.some(key => cleanInput === key || words.includes(key))) {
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

  // --- BOT LOGIC (Intent-Based Priority) ---
  const generateBotResponse = useCallback(async (query) => {
    const cleanInput = query.toLowerCase().trim();

    const immediateMatches = ['how are you', 'hows it going', 'how are things', 'thanks', 'thank you', 'thx', 'ty', 'cool', 'nice', 'awesome'];
    if (immediateMatches.includes(cleanInput)) {
      const personalityReply = getPersonalityResponse(cleanInput);
      if (personalityReply) return { role: 'bot', text: personalityReply };
    }

    const greetings = ['hi', 'hello', 'hey', 'namaskar', 'vanakam', 'vanakkam', 'namaste', 'morning', 'afternoon', 'evening', 'hola'];
    const fillers = [
      'need help finding about', 'help me to find', 'help me find', 'looking for', 
      'tell me about', 'show me', 'where is', 'i want to see', 'find', 'search', 
      'info about', 'details on', 'can you', 'please', 'stuff about', 'need help', 
      'help me', 'finding', 'about', 'to find', 'help me to find info about'
    ];
    
    let searchTerms = cleanInput;
    [...fillers, ...greetings].forEach(word => {      
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      searchTerms = searchTerms.replace(regex, '');
    });
    searchTerms = searchTerms.trim();

    if (searchTerms.length >= 2) {
      try {
        const results = await searchAllPages(searchTerms);
        if (results && results.length > 0) {
          const uniqueMatches = Array.from(new Map(results.map(item => [item.id, item])).values());
          const isFuzzy = !uniqueMatches[0].isExact;
          
          const successPhrases = [
            `Goal! ⚽ I found ${uniqueMatches.length} section(s) for "${searchTerms}":`,
            `It's a Six! 🏏 Found ${uniqueMatches.length} matching area(s):`,
            `Slam Dunk! 🏀 Check out these ${uniqueMatches.length} results:`,
            `Touchdown! 🏈 I've located ${uniqueMatches.length} section(s) for you:`,
            `Bullseye! 🎯 I found ${uniqueMatches.length} match(es) for "${searchTerms}":`,
            `Grand Slam! 🎾 Here are the ${uniqueMatches.length} section(s) you need:`,
            `Hole-in-one! ⛳ Found ${uniqueMatches.length} result(s):`
          ];

          const fuzzyPhrases = [
            `Close call! 🚩 No exact match for "${searchTerms}", but check these replays:`,
            `Reviewing the replay... 📺 I found these similar results for "${searchTerms}":`,
            `Photo finish! 📸 No direct hit, but these are close in the standings:`,
            `Outside edge! 🏏 No direct hit for "${searchTerms}", but try these:`
          ];

          const responseText = isFuzzy 
            ? fuzzyPhrases[Math.floor(Math.random() * fuzzyPhrases.length)]
            : successPhrases[Math.floor(Math.random() * successPhrases.length)];

          return { 
            role: 'bot', 
            text: responseText,
            actions: uniqueMatches 
          };
        }
      } catch (error) {
        console.error("Search error", error);
      }
    }

    const personalityReply = getPersonalityResponse(cleanInput);
    if (personalityReply) return { role: 'bot', text: personalityReply };

    const failPhrases = [
      `Swing and a miss! ⚾ No results for "${searchTerms || cleanInput}".`,
      `Clean Bowled! 🏏 I couldn't find anything matching that query.`,
      `Double Fault! 🎾 No sections found for "${searchTerms || cleanInput}".`,
      `Shot clock violation! 🏀 No matches found this time.`,
      `Red Card! 🟥 I couldn't find any data for that keyword.`,
      `Offside! 🏁 No sections match "${searchTerms || cleanInput}" in my playbook.`
    ];

    return { 
      role: 'bot', 
      text: `${failPhrases[Math.floor(Math.random() * failPhrases.length)]} Please type a simple keyword like 'Events' or 'Stadium'.` 
    };
  }, []);

  const handleActionClick = (item) => {
    setIsOpen(false);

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
      setTimeout(performScroll, 1000); 
    } else {
      performScroll();
    }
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
      {/* TOOLTIP JSX - Managed by the 30s/5s logic */}
      {showTooltip && !isOpen && (
        <div className="bot-tooltip">
          <span className="wave-emoji">👋</span> Need help?
          <div className="tooltip-arrow"></div>
        </div>
      )}

      <button className="bot-launcher" onClick={() => {
        setIsOpen(!isOpen);
        setShowTooltip(false); // Hide tooltip immediately when bot is opened
      }}>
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
              placeholder="Keyword only (e.g. Stadium, Events)..." 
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