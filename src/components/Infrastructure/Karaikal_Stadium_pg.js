import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Karaikal_Stadium_pg.css';
import {
  GiCricketBat,
  GiSoccerBall,
  GiArcheryTarget,
  GiSwimfins,
  GiBoxingGlove
} from "react-icons/gi";


const StadiumDetails = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);

  // Monitor Theme Changes
  useEffect(() => {
    window.scrollTo(0, 0);

    // Initial check
    const checkTheme = () => {
      const theme = document.documentElement.getAttribute('data-theme');
      setIsDarkMode(theme === 'dark');
    };
    checkTheme();

    // Observe changes to the 'data-theme' attribute on <html>
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => observer.disconnect();
  }, []);

  const accentColor = isDarkMode ? '#ffb300' : '#1e4f94';

  const additionalImages = [
    '/Assets/Images/Karaikal_Stadium.jpeg',
    '/Assets/Images/Karaikal stadium.jpeg',
    '/Assets/Images/Karaikal stadium indoor.jpeg',
  ];

  // Unique Sports Data
  const sportsDisciplines = [
  { icon: <GiCricketBat />, name: "Cricket", color: "#ff7043" },
  { icon: <GiSoccerBall />, name: "Football", color: "#43a047" },
  { icon: <GiArcheryTarget />, name: "Archery", color: "#66bb6a" },
  { icon: <GiSwimfins />, name: "Swimming", color: "#29b6f6" },
  { icon: <GiBoxingGlove />, name: "Boxing", color: "#ef5350" }
];

  return (
    <div className="stadium-details-page">
      {/* 1. HERO SECTION */}
      <section className="stadium-hero">
        <Container>
          <Row className="align-items-center min-vh-75">
            <Col lg={6} className="mb-4 mb-lg-0">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="hero-image-wrapper"
              >
                <img src="/Assets/Images/Karaikal_Stadium.jpeg" alt="Stadium Main" />
                <div className="image-accent-glow"></div>
              </motion.div>
            </Col>
            <Col lg={6}>
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="stadium-info-card"
              >
                {/* Fixed Location Tag with Dynamic Color */}
                <span className="location-tag" style={{ color: accentColor }}>
                  <i className="bi bi-geo-alt-fill"></i> Karaikal, Puducherry
                </span>

                <h1 className="display-4 fw-bold main-headline">
                  Karaikal Indoor <br/>
                  <span style={{ color: accentColor }}>Stadium</span>
                </h1>

                <p className="description-text">
                  A premier multi-purpose sports facility designed to host state and national level indoor games. 
                  Equipped with professional-grade flooring and lighting systems to support badminton, volleyball, and more.
                </p>
                
                <div className="stadium-specs">
                  <div className="spec-item" style={{ borderLeft: `0px solid ${accentColor}` }}>
                    <span className="label">Area Coverage</span>
                    <span className="value">12,500 Sq. Ft.</span>
                  </div>
                  <div className="spec-item" style={{ borderLeft: `0px solid ${accentColor}` }}>
                    <span className="label">Seating Capacity</span>
                    <span className="value">500+</span>
                  </div>
                </div>

                <div className="action-row mt-4">
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="map-btn" 
                    style={{ backgroundColor: accentColor }}
                  >
                    <i className="bi bi-map-fill me-2"></i> View on Google Maps
                  </a>
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 2. UNIQUE SPORTS DNA RIBBON */}
      <section className="sports-dna-ribbon">
        <Container>
          <div className="ribbon-wrapper shadow-lg">
            <div className="ribbon-text">
              <h4>Sports <span>Disciplines</span></h4>
              <p>Professional training hubs for:</p>
            </div>
            
            <div className="sports-icons-row">
              {sportsDisciplines.map((sport, index) => (
                <motion.div 
                  key={index}
                  className="sport-squircle-card"
                  whileHover={{ y: -12, scale: 1.05 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div 
                    className="squircle-icon-container" 
                    style={{ '--sport-accent': sport.color, fontSize: "2rem", color: sport.color }}
                    >
                    {sport.icon}
                  </div>
                  <span className="sport-name">{sport.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. GALLERY PREVIEW SECTION */}
      <section className="gallery-preview-section">
        <Container>
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <h2 className="section-title">Facility Highlights</h2>
              <div className="accent-line" style={{ backgroundColor: accentColor }}></div>
            </div>
            <Button 
              variant="outline-primary" 
              className="view-more-btn" 
              style={{ borderColor: accentColor, color: isDarkMode ? '#fff' : accentColor }}
              onClick={() => navigate('/gallery')}
            >
              VIEW FULL GALLERY <i className="bi bi-arrow-right ms-2"></i>
            </Button>
          </div>

          <Row className="g-4">
            {additionalImages.map((img, idx) => (
              <Col md={4} key={idx}>
                <motion.div 
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="preview-img-card clickable-gallery"
                  onClick={() => setSelectedImg(img)}
                >
                  <img src={img} alt={`View ${idx}`} />
                  <div className="gallery-overlay"><i className="bi bi-fullscreen"></i></div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="lightbox-overlay" 
            onClick={() => setSelectedImg(null)}
          >
            <motion.button 
              className="close-lightbox"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              style={{ backgroundColor: accentColor }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImg(null);
              }}
            >
              <i className="bi bi-x-lg"></i>
            </motion.button>

            <motion.img 
              src={selectedImg} 
              initial={{ scale: 0.8, rotate: -2 }} 
              animate={{ scale: 1, rotate: 0 }} 
              exit={{ scale: 0.8, rotate: -2 }}
              className="lightbox-img shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            
            <div className="lightbox-back-hint">
               <i className="bi bi-arrow-left"></i> Click anywhere to go back
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StadiumDetails;