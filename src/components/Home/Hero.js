import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
// 1. IMPORT REMOVED: We no longer import the background from src
import '../Styles/Stadium.css';

const Hero = () => {
  // State to handle the More/Less toggle
  const [showAll, setShowAll] = useState(false);

  // Your news data array
  const newsItems = [
    {
      time: "2 HOURS AGO",
      color: "#ffeb3b",
      text: "4K Sports is redefining sports infrastructure by introducing international standard turf and equipment across all major Puducherry stadiums to benefit local athletes."
    },
    {
      time: "YESTERDAY",
      color: "#ffb300",
      text: "Training sessions for youth athletes have officially started at the Indira Gandhi Sports Complex under the guidance of certified national-level coaches."
    },
    {
      time: "2 DAYS AGO",
      color: "#ffeb3b",
      text: "New registration portal for the upcoming State Level Athletics Meet is now live. Athletes are encouraged to register before the weekend deadline."
    }
  ];

  // Determine which items to display
  const displayedNews = showAll ? newsItems : newsItems.slice(0, 2);

  return (
    <section 
      id="home" 
      className="hero-stadium" 
      // 2. UPDATED PATH: Pointing directly to the Assets folder in public
      style={{ 
        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('/Assets/Images/BG-img.webp')` 
      }}
    >
      <Container fluid className="px-lg-5">
        <div className="glass-card">
          <div className="d-flex justify-content-between align-items-center mb-3 text-white">
            <div className="d-flex align-items-center">
              <i className="bi bi-bell-fill bell-icon"></i>
              <h5 className="mb-0 fw-bold">What's New</h5>
            </div>
            {/* Toggle Button: Changes text based on state */}
            <button 
              onClick={() => setShowAll(!showAll)} 
              className="more-toggle-btn border-0 bg-transparent"
            >
              {showAll ? 'Less' : 'More'}
            </button>
          </div>
          
          <div className="news-feed text-white">
            {displayedNews.map((item, index) => (
              <div className="news-item" key={index}>
                <small className="news-timestamp" style={{color: item.color}}>● {item.time}</small>
                <p className="news-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;