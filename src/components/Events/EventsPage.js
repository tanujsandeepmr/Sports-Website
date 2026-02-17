import React, { useEffect, useState, useRef, useCallback } from 'react';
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

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const { scrollYProgress } = useScroll({ target: containerRef });
  const dynamicBg = useTransform(scrollYProgress, [0, 0.5, 1], ["hsl(27, 79%, 87%)", "#f0fbff", "#c9f1b9"]);

  const events = [
    { id: "hockey", date: "23 Aug", time: "6:00 AM", title: "Major Dhyan Chand Trophy", subtitle: "Hockey Championship", category: "Future Olympian - Under-14 age category", location: "Achariya Engineering College Hockey Ground, Villianur", icon: <GiHockey />, color: "#ff5722", description: "300 players participated from Schools and State Hockey Association to celebrate the wizard of hockey.", images: ["/Assets/Images/kheloeve-1.png", "/Assets/Images/kheloeve-1-1.png"] },
    { id: "kids", date: "23 Aug", time: "10:00 AM", title: "Kids Sports Meet", subtitle: "Future Olympians", category: "Under-10 age category", location: "Indira Gandhi Stadium, Uppalam, Puducherry", icon: <GiRunningShoe />, color: "#4caf50", description: "250 kids participated from different schools in this future Olympian focused grassroots event.", images: ["/Assets/Images/kheloeve-2.png", "/Assets/Images/kheloeve-2-1.png"] },
    { id: "workers", date: "25 Aug", time: "8:00 AM", title: "Front Line Workers Sports Meet", subtitle: "Health Day", category: "Overall Well-being Initiative", location: "Oulgaret Municipality, Pavazakaran chavady", icon: <GiWeightLiftingUp />, color: "#2196f3", description: "200 Front Line workers and Green Warriors participated in matches focused on health and overall wellbeing.", images: ["/Assets/Images/kheloeve-3.png", "/Assets/Images/kheloeve-3-1.png"] },
    { id: "pwd", date: "25 Aug", time: "2:00 PM", title: "PWD & Special Children Meet", subtitle: "Special Day Celebration", category: "Disabled People Initiative", location: "Rajiv Gandhi Indoor Stadium, Uppalam", icon: <GiThreeFriends />, color: "#e91e63", description: "185 competitors from Schools and Associations participated in this heartwarming inclusive sports meet.", images: ["/Assets/Images/kheloeve-4.png", "/Assets/Images/kheloeve-4-1.png"] },
    { id: "volleyball", date: "26 Aug", time: "10:00 AM", title: "Inter Department Tournament", subtitle: "Volleyball (M) & Throwball (W)", category: "Govt. Departments Competition", location: "Multipurpose Indore Stadium, Lawspet", icon: <GiVolleyballBall />, color: "#ffb300", description: "250 staff participated from different Govt. Departments to foster competitive spirit and fitness.", images: ["/Assets/Images/kheloeve-5.png", "/Assets/Images/kheloeve-5-1.png"] },
    { id: "yoga", date: "26 Aug", time: "5:00 PM", title: "Divine Yoga for Public (Women) Mass Programme", subtitle: "Physical Literacy Day", category: "Women's Meditative Manifestation", location: "Community Welfare Hall, Mudaliyarpet, Puducherry", icon: <GiMeditation />, color: "#9c27b0", description: "210 Home makers participated from different places in this meditative mass programme.", images: ["/Assets/Images/kheloeve-6.png", "/Assets/Images/kheloeve-6-1.png"] },
    { id: "gated", date: "27 Aug", time: "2:00 PM", title: "Gated Community Sports Meet", subtitle: "Sports on Vinayagar Chathurthi Day", category: "Community Outreach", location: "Sri Nivas Towers, Ajeesh Nagar, Puducherry", icon: <GiModernCity />, color: "#795548", description: "200 Residents participated along with their family members in localized festive sports celebrations.", images: ["/Assets/Images/kheloeve-7.png", "/Assets/Images/kheloeve-7-1.png"] },
    { id: "marathon", date: "28 Aug", time: "6:00 AM", title: "Marathon", subtitle: "Sports for All", category: "Community Initiative", location: "Gandhi Thidal, Goubert Avenue, Beach Road, Puducherry", icon: <GiRunningShoe />, color: "#00bcd4", description: "175 students participated from different Colleges in this scenic coastal run.", images: ["/Assets/Images/kheloeve-8.png", "/Assets/Images/kheloeve-8-1.png"] },
    { id: "debate", date: "28 Aug", time: "3:00 PM", title: "Sports Elocution & Debates", subtitle: "Role of Khelo India for the development of  Indian sports in world  arena", category: "Tamil & English Debate", location: "Presidency Hr. Sec. School, Reddiyarpalayam, Puducherry", icon: <GiMicrophone />, color: "#607d8b", description: "150 students debated on 'Role of Khelo India for the development of Indian sports in world arena'.", images: ["/Assets/Images/kheloeve-9.png", "/Assets/Images/kheloeve-9-1.png"] },
    { id: "health", date: "29 Aug", time: "10:00 AM", title: "Mega Sports Health Camp", subtitle: "Wellness for Athletes", category: "Trainees, Parents & Coaches", location: "Indira Gandhi Medical College, Kadirkamam, Puducherry", icon: <GiHealthCapsule />, color: "#f44336", description: "A comprehensive health camp involving regional Coaching Centres, Schools, and Colleges.", images: ["/Assets/Images/kheloeve-11.png", "/Assets/Images/kheloeve-10-1.png"] },
    { id: "senior", date: "29 Aug", time: "2:00 PM", title: "Senior Citizen Sports Meet", subtitle: "Fitness and Recreational", category: "Active Aging Program", location: "TAC, Spider Sports Ground, Lawspet, Puducherry", icon: <GiOldKing />, color: "#ff9800", description: "175 senior citizens participated from different areas in recreational games.", images: ["/Assets/Images/kheloeve-11.png", "/Assets/Images/kheloeve-11-1.png"] },
    { id: "tennis", date: "30 Aug", time: "7:00 AM", title: "Administrative Officers Exhibition Tennis Show Match", subtitle: "Administrative Fitness", category: "IAS, IPS and IFS Show Match", location: "Officers Tennis Court, Indiranagar, Gorimedu", icon: <GiTennisRacket />, color: "#3f51b5", description: "Top administrative officers leading by example through a high-spirited exhibition show match.", images: ["/Assets/Images/kheloeve-12.png", "/Assets/Images/kheloeve-12-1.png"] },
    { id: "badminton", date: "30 Aug", time: "3:00 PM", title: "Heads Exhibition Badminton  Show Match", subtitle: "Flexible Fitness for Heads", category: "Departmental Heads Match", location: "APJ Abdulkalam Badminton Court, Puducherry", icon: <GiShuttlecock />, color: "#009688", description: "Department and Institution Heads participated in a friendly Badminton show match.", images: ["/Assets/Images/kheloeve-13.png", "/Assets/Images/kheloeve-13-1.png"] },
    { id: "rally", date: "31 Aug", time: "7:00 AM", title: "National Sports Day - 2025 Rally", subtitle: "Fit India – Sundays on Cycles", category: "Fit India campaign", location: "Gandhi Thidal, Goubert Avenue, Beach Road, Puducherry", icon: <GiFullMotorcycleHelmet />, color: "#4caf50", description: "300 Cyclists from Institutions, Academies, and Coaching Centres celebrated National Sports Day.", images: ["/Assets/Images/kheloeve-14.png", "/Assets/Images/kheloeve-14-1.png"] }
  ];

  const currentEvent = events.find(e => e.id === activeEventId);

  const handleNext = useCallback(() => {
    const currentIndex = events.findIndex(e => e.id === activeEventId);
    setActiveEventId(events[(currentIndex + 1) % events.length].id);
  }, [activeEventId]);

  const handlePrev = useCallback(() => {
    const currentIndex = events.findIndex(e => e.id === activeEventId);
    setActiveEventId(events[(currentIndex - 1 + events.length) % events.length].id);
  }, [activeEventId]);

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
        <Container className="position-relative text-center">
            <span className="gov-label-landscape">Government of Puducherry</span>
            <h1 className="main-event-title-landscape">KHELO PUDUCHERRY <span>MAHATSAV</span></h1>
            <p className="event-range-landscape">National Sports Day 2025 | 23rd — 31st August</p>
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
        {/* Navigation Hit Zones */}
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
                {/* IMAGES AT THE TOP */}
                <div className="top-image-strip">
                   <div className="strip-img-box"><img src={currentEvent.images[0]} alt="Action 1" /></div>
                   <div className="strip-img-box"><img src={currentEvent.images[1]} alt="Action 2" /></div>
                </div>

                {/* CONTENT AT THE BOTTOM */}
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