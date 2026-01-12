import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import '../Styles/Hero.css';

const Hero = () => {
  const [showAll, setShowAll] = useState(false);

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

  const displayedNews = showAll ? newsItems : newsItems.slice(0, 2);

  return (
    <section id="home" className="hero-stadium-fixed-layer">
      {/* --- LAYER 1: THE VIDEO BACKGROUND --- */}
      <div className="hero-bg-video-wrapper">
        <video autoPlay muted loop playsInline className="hero-video-full">
          <source src="/Assets/Videos/Stadium.mp4" type="video/mp4" />
        </video>
        <div className="hero-video-tint-overlay"></div>
      </div>

      {/* --- LAYER 2: THE OVERLAY CONTENT --- */}
      <Container fluid className="hero-foreground-content">
        <div className="glass-news-box">
          <div className="d-flex justify-content-between align-items-center mb-4 text-white">
            <div className="d-flex align-items-center">
              <i className="bi bi-bell-fill bell-icon-sporty me-2"></i>
              <h5 className="mb-0 fw-bold header-title">What's New</h5>
            </div>
            <button 
              onClick={() => setShowAll(!showAll)} 
              className="more-toggle-sporty-btn"
            >
              {showAll ? 'Show Less' : 'Read More'}
            </button>
          </div>
          
          <div className="news-stack-container">
            {displayedNews.map((item, index) => (
              <div className="news-individual-box" key={index}>
                <small className="news-timestamp-label" style={{color: item.color}}>
                  <span className="dot">●</span> {item.time}
                </small>
                <p className="news-description-text text-white mb-0">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;