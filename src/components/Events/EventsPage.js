import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Container } from 'react-bootstrap';
import { 
  GiHockey, GiRunningShoe, GiWeightLiftingUp, GiThreeFriends, 
  GiVolleyballBall, GiMeditation, GiModernCity, GiMicrophone, 
  GiHealthCapsule, GiOldKing, GiTennisRacket, GiShuttlecock, GiFullMotorcycleHelmet, GiPlainArrow
} from "react-icons/gi";
import './EventsPage.css';

const EventsPage = () => {
  const [activeEventId, setActiveEventId] = useState("hockey");
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoverSide, setHoverSide] = useState(null); 

  // --- 1. STABILIZE DATA WITH USEMEMO ---
  const events = useMemo(() => [
    { id: "hockey", date: "23 Aug '25", time: "6:00 AM", title: "Major Dhyan Chand Trophy", subtitle: "Hockey Championship", category: "Future Olympian", location: "Achariya Engineering College, Villianur", icon: <GiHockey />, color: "#ff5722", description: "300 players participated to celebrate the wizard of hockey.", images: ["/Assets/Images/kheloeve-1.png", "/Assets/Images/kheloeve-1-1.png"] },
    { id: "kids", date: "23 Aug '25", time: "10:00 AM", title: "Kids Sports Meet", subtitle: "Future Olympians", category: "Under-10", location: "Indira Gandhi Stadium, Uppalam", icon: <GiRunningShoe />, color: "#4caf50", description: "250 kids participated in this grassroots Olympian focused event.", images: ["/Assets/Images/kheloeve-2.png", "/Assets/Images/kheloeve-2-1.png"] },
    { id: "workers", date: "25 Aug '25", time: "8:00 AM", title: "Front Line Workers Meet", subtitle: "Health Day", category: "Well-being", location: "Oulgaret Municipality", icon: <GiWeightLiftingUp />, color: "#2196f3", description: "200 Green Warriors participated in matches focused on wellbeing.", images: ["/Assets/Images/kheloeve-3.png", "/Assets/Images/kheloeve-3-1.png"] },
    { id: "pwd", date: "25 Aug '25", time: "2:00 PM", title: "Special Children Meet", subtitle: "Inclusion Celebration", category: "Inclusive Initiative", location: "Rajiv Gandhi Indoor Stadium", icon: <GiThreeFriends />, color: "#e91e63", description: "185 competitors participated in this heartwarming inclusive meet.", images: ["/Assets/Images/kheloeve-4.png", "/Assets/Images/kheloeve-4-1.png"] },
    { id: "volleyball", date: "26 Aug '25", time: "10:00 AM", title: "Inter Dept Tournament", subtitle: "Volleyball & Throwball", category: "Govt Competition", location: "Lawspet Stadium", icon: <GiVolleyballBall />, color: "#ffb300", description: "250 staff participated to foster competitive spirit.", images: ["/Assets/Images/kheloeve-5.png", "/Assets/Images/kheloeve-5-1.png"] },
    { id: "yoga", date: "26 Aug '25", time: "5:00 PM", title: "Divine Yoga for Women", subtitle: "Physical Literacy", category: "Meditative Manifestation", location: "Mudaliyarpet Hall", icon: <GiMeditation />, color: "#9c27b0", description: "210 Home makers participated in this mass programme.", images: ["/Assets/Images/kheloeve-6.png", "/Assets/Images/kheloeve-6-1.png"] },
    { id: "gated", date: "27 Aug '25", time: "2:00 PM", title: "Gated Community Meet", subtitle: "Vinayagar Chathurthi Sports", category: "Community Outreach", location: "Sri Nivas Towers", icon: <GiModernCity />, color: "#795548", description: "200 Residents participated in festive sports celebrations.", images: ["/Assets/Images/kheloeve-7.png", "/Assets/Images/kheloeve-7-1.png"] },
    { id: "marathon", date: "28 Aug '25", time: "6:00 AM", title: "Marathon", subtitle: "Sports for All", category: "Coastal Run", location: "Gandhi Thidal, Beach Road", icon: <GiRunningShoe />, color: "#00bcd4", description: "175 students participated in this scenic coastal run.", images: ["/Assets/Images/kheloeve-8.png", "/Assets/Images/kheloeve-8-1.png"] },
    { id: "debate", date: "28 Aug '25", time: "3:00 PM", title: "Elocution & Debates", subtitle: "Khelo India Discussion", category: "Academic Sports", location: "Presidency School, Reddiyarpalayam", icon: <GiMicrophone />, color: "#607d8b", description: "150 students debated on Indian sports in the world arena.", images: ["/Assets/Images/kheloeve-9.png", "/Assets/Images/kheloeve-9-1.png"] },
    { id: "health", date: "29 Aug '25", time: "10:00 AM", title: "Mega Sports Health Camp", subtitle: "Wellness for Athletes", category: "Athlete Wellness", location: "Indira Gandhi Medical College", icon: <GiHealthCapsule />, color: "#f44336", description: "Comprehensive health camp for regional coaching centres.", images: ["/Assets/Images/kheloeve-10.png", "/Assets/Images/kheloeve-10-1.png"] },
    { id: "senior", date: "29 Aug '25", time: "2:00 PM", title: "Senior Citizen Meet", subtitle: "Fitness and Recreational", category: "Active Aging", location: "Lawspet Sports Ground", icon: <GiOldKing />, color: "#ff9800", description: "175 senior citizens participated in recreational games.", images: ["/Assets/Images/kheloeve-11.png", "/Assets/Images/kheloeve-11-1.png"] },
    { id: "tennis", date: "30 Aug '25", time: "7:00 AM", title: "Officers Tennis Match", subtitle: "Administrative Fitness", category: "Exhibition Match", location: "Gorimedu Court", icon: <GiTennisRacket />, color: "#3f51b5", description: "Top administrative officers leading by example.", images: ["/Assets/Images/kheloeve-12.png", "/Assets/Images/kheloeve-12-1.png"] },
    { id: "badminton", date: "30 Aug '25", time: "3:00 PM", title: "Heads Badminton Match", subtitle: "Flexible Fitness", category: "Leadership Match", location: "Lawspet Court", icon: <GiShuttlecock />, color: "#009688", description: "Department and Institution Heads in a friendly show match.", images: ["/Assets/Images/kheloeve-13.png", "/Assets/Images/kheloeve-13-1.png"] },
    //{ id: "rally", date: "31 Aug '25", time: "7:00 AM", title: "National Sports Day Rally", subtitle: "Sundays on Cycles", category: "Fit India campaign", location: "Gandhi Thidal", icon: <GiFullMotorcycleHelmet />, color: "#4caf50", description: "300 Cyclists celebrated National Sports Day.", images: ["/Assets/Images/kheloeve-14.png", "/Assets/Images/kheloeve-14-1.png"] }
    { id: "rally", date: "31 Aug '25", time: "7:00 AM", title: "National Sports Day Rally", subtitle: "Sundays on Cycles", category: "Fit India campaign", location: "Gandhi Thidal", icon: <GiFullMotorcycleHelmet />, color: "#4caf50", description: "300 Cyclists celebrated National Sports Day.", images: ["/Assets/Images/Default image.png", "/Assets/Images/Default image.png"] }
  ], []);

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const { scrollYProgress } = useScroll({ target: containerRef });
  const dynamicBg = useTransform(scrollYProgress, [0, 0.5, 1], ["hsl(27, 79%, 87%)", "#f0fbff", "#c9f1b9"]);

  const currentEvent = events.find(e => e.id === activeEventId);

  // --- 2. OPTIMIZED HANDLERS ---
  const handleNext = useCallback(() => {
    setActiveEventId((prevId) => {
      const currentIndex = events.findIndex(e => e.id === prevId);
      return events[(currentIndex + 1) % events.length].id;
    });
  }, [events]);

  const handlePrev = useCallback(() => {
    setActiveEventId((prevId) => {
      const currentIndex = events.findIndex(e => e.id === prevId);
      return events[(currentIndex - 1 + events.length) % events.length].id;
    });
  }, [events]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleNext, handlePrev]);

  return (
    <motion.div className="events-page-landscape pt-0" ref={containerRef} style={{ backgroundColor: dynamicBg }}>
      
      {/* --- UNIQUE CURSOR --- */}
      <AnimatePresence>
        {hoverSide && (
          <motion.div 
            className="custom-nav-cursor"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            style={{ left: mousePos.x, top: mousePos.y }}
          >
            <div className="cursor-ring" style={{ borderColor: currentEvent.color }}></div>
            <GiPlainArrow className="cursor-arrow" style={{ 
              transform: hoverSide === 'left' ? 'rotate(90deg)' : 'rotate(-90deg)',
              color: currentEvent.color
            }} />
          </motion.div>
        )}
      </AnimatePresence>

      <section className="events-hero-landscape mt-0">
        <div className="hero-overlay-landscape"></div>
        <Container className="position-relative">
            <div className="hero-flex-wrapper">
                <div className="hero-text-content">
                    <span className="gov-label-landscape">Government of Puducherry</span>
                    <h1 className="main-event-title-landscape">KHELO PUDUCHERRY <span>MAHATSAV</span></h1>
                    <p className="event-range-landscape">National Sports Day 2025 | 23rd — 31st August</p>
                </div>

                {/* POSTER FLASHCARD */}
                <motion.div 
                    initial={{ opacity: 0, x: 50, rotate: 5 }}
                    animate={{ opacity: 1, x: 0, rotate: -2 }}
                    whileHover={{ rotate: 0, scale: 1.05 }}
                    className="hero-poster-flashcard shadow-2xl"
                >
                    <img src="/Assets/Images/kheloimg.png" alt="Khelo India Poster" />
                    <div className="poster-shine"></div>
                </motion.div>
            </div>
        </Container>
      </section>

      {/* FULL WIDTH NAVIGATION BAR */}
      <div className="horizontal-nav-bar shadow-sm">
        <Container fluid className="px-4">
          <div className="horizontal-scroll-track">
            {events.map((item) => (
              <div 
                key={item.id} 
                className={`nav-item-box ${activeEventId === item.id ? 'active' : ''}`} 
                onClick={() => setActiveEventId(item.id)} 
                style={{ '--accent': item.color }}
              >
                <div className="nav-icon-wrapper">{item.icon}</div>
                <span className="nav-date-label">{item.date}</span>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <main className="landscape-content-section">
        <div className="page-hit-zone left-edge" onClick={handlePrev} onMouseEnter={() => setHoverSide('left')} onMouseLeave={() => setHoverSide(null)} />
        <div className="page-hit-zone right-edge" onClick={handleNext} onMouseEnter={() => setHoverSide('right')} onMouseLeave={() => setHoverSide(null)} />

        <Container fluid="lg">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeEventId}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="landscape-report-card shadow-lg"
            >
              <div className="stacked-layout">
                <div className="top-image-strip">
                    <div className="strip-img-box"><img src={currentEvent.images[0]} alt="Action 1" /></div>
                    <div className="strip-img-box"><img src={currentEvent.images[1]} alt="Action 2" /></div>
                </div>

                <div className="bottom-content-strip">
                  <div className="content-inner-padding">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <span className="landscape-badge" style={{ backgroundColor: currentEvent.color }}>{currentEvent.time} | {currentEvent.date}</span>
                        <div className="meta-loc-text"><i className="bi bi-geo-alt-fill"></i> {currentEvent.location}</div>
                    </div>

                    <h2 className="landscape-title">{currentEvent.title}</h2>
                    <h5 className="landscape-subtitle" style={{ color: currentEvent.color }}>{currentEvent.subtitle}</h5>
                    <div className="landscape-divider" style={{ backgroundColor: currentEvent.color }}></div>
                    <p className="landscape-description">{currentEvent.description}</p>
                    
                    <div className="landscape-watermark" style={{ color: currentEvent.color }}>{currentEvent.icon}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </main>

      <nav className="bottom-points-nav">
        <div className="points-track">
          {events.map((e) => (
            <button 
              key={e.id} 
              className={`point-dot ${activeEventId === e.id ? 'active' : ''}`} 
              onClick={() => setActiveEventId(e.id)} 
              style={{ backgroundColor: activeEventId === e.id ? e.color : '#cbd5e1' }} 
            />
          ))}
        </div>
      </nav>
    </motion.div>
  );
};

export default EventsPage;