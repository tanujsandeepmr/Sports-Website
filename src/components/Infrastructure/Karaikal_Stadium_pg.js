import React, { useEffect, useState, useCallback } from 'react';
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
import { FiChevronLeft, FiChevronRight, FiX, FiMaximize2 } from "react-icons/fi";

const StadiumDetails = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedImgIdx, setSelectedImgIdx] = useState(null); 
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);

  // Monitor Theme Changes
  useEffect(() => {
    window.scrollTo(0, 0);
    const checkTheme = () => {
      const theme = document.documentElement.getAttribute('data-theme');
      setIsDarkMode(theme === 'dark');
    };
    checkTheme();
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

  const sportsDisciplines = [
    { icon: <GiCricketBat />, name: "Cricket", color: "#ff7043" },
    { icon: <GiSoccerBall />, name: "Football", color: "#43a047" },
    { icon: <GiArcheryTarget />, name: "Archery", color: "#66bb6a" },
    { icon: <GiSwimfins />, name: "Swimming", color: "#29b6f6" },
    { icon: <GiBoxingGlove />, name: "Boxing", color: "#ef5350" }
  ];

  // 1. Hero Slideshow Auto-play logic
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % additionalImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [additionalImages.length]);

  // 2. Lightbox Navigation Logic
  const showNextImg = useCallback((e) => {
    e?.stopPropagation();
    setSelectedImgIdx((prev) => (prev + 1) % additionalImages.length);
  }, [additionalImages.length]);

  const showPrevImg = useCallback((e) => {
    e?.stopPropagation();
    setSelectedImgIdx((prev) => (prev - 1 + additionalImages.length) % additionalImages.length);
  }, [additionalImages.length]);

  // 3. Keyboard Support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedImgIdx === null) return;
      if (e.key === 'ArrowRight') showNextImg();
      if (e.key === 'ArrowLeft') showPrevImg();
      if (e.key === 'Escape') setSelectedImgIdx(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImgIdx, showNextImg, showPrevImg]);

  return (
    <div className="stadium-details-page pt-0">
      {/* 1. HERO SECTION */}
      <section className="stadium-hero mt-0">
        <Container>
          <Row className="align-items-center min-vh-75 flex-column-reverse flex-lg-row">
            {/* CONTENT LEFT */}
            <Col lg={6}>
              <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="stadium-info-card">
                <span className="location-tag" style={{ color: accentColor }}>
                  <i className="bi bi-geo-alt-fill"></i> Karaikal, Puducherry
                </span>
                <h1 className="display-4 fw-bold main-headline">
                  Karaikal Indoor <br/>
                  <span style={{ color: accentColor }}>Stadium</span>
                </h1>
                <p className="description-text">
                  A premier multi-purpose sports facility designed to host state and national level indoor games. 
                  Equipped with professional-grade flooring for badminton, volleyball, and more.
                </p>
                <div className="stadium-specs">
                  <div className="spec-item">
                    <span className="label">Area Coverage</span>
                    <span className="value">12,500 Sq. Ft.</span>
                  </div>
                  <div className="spec-item">
                    <span className="label">Seating Capacity</span>
                    <span className="value">500+</span>
                  </div>
                </div>
                <div className="action-row mt-4">
                  <a href="https://maps.app.goo.gl/w2mDQpJWoeQVntzf6" target="_blank" rel="noreferrer" className="map-btn" style={{ backgroundColor: accentColor }}>
                    GET DIRECTIONS
                  </a>
                </div>
              </motion.div>
            </Col>

            {/* SLIDESHOW RIGHT */}
            <Col lg={6}>
              <div className="hero-slideshow-container">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={heroSlideIdx}
                    src={additionalImages[heroSlideIdx]} 
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8 }}
                    className="hero-main-slide"
                  />
                </AnimatePresence>
                <div className="slide-progress-dots">
                   {additionalImages.map((_, idx) => (
                     <div 
                        key={idx} 
                        className={`dot ${heroSlideIdx === idx ? 'active' : ''}`} 
                        style={{ background: heroSlideIdx === idx ? accentColor : 'rgba(255,255,255,0.3)' }} 
                     />
                   ))}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 2. SPORTS DISCIPLINES */}
      <section className="sports-dna-ribbon">
        <Container>
          <div className="ribbon-wrapper shadow-lg">
            <div className="ribbon-text">
              <h4>Sports <span>Disciplines</span></h4>
            </div>
            <div className="sports-icons-row">
              {sportsDisciplines.map((sport, index) => (
                <motion.div key={index} className="sport-squircle-card" whileHover={{ y: -10 }}>
                  <div className="squircle-icon-container" style={{ color: sport.color }}>{sport.icon}</div>
                  <span className="sport-name">{sport.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. FACILITY HIGHLIGHTS */}
      <section className="gallery-preview-section">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-5">
            <h2 className="section-title">Facility Highlights</h2>
            <Button variant="outline-primary" className="view-more-btn" onClick={() => navigate('/gallery')} style={{ borderColor: accentColor, color: accentColor }}>
              VIEW FULL GALLERY
            </Button>
          </div>
          <Row className="g-4">
            {additionalImages.map((img, idx) => (
              <Col md={4} key={idx}>
                <motion.div whileHover={{ scale: 1.03 }} className="preview-img-card" onClick={() => setSelectedImgIdx(idx)}>
                  <img src={img} alt="Karaikal Stadium" />
                  <div className="zoom-overlay"><FiMaximize2 /></div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 4. LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {selectedImgIdx !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="global-lightbox">
            <div className="lightbox-backdrop" onClick={() => setSelectedImgIdx(null)} />
            
            {/* Close Button */}
            <button className="lb-close" onClick={() => setSelectedImgIdx(null)} style={{ background: accentColor }}><FiX /></button>

            {/* Navigation Arrows */}
            {additionalImages.length > 1 && (
              <>
                <button className="lb-nav left" onClick={showPrevImg}><FiChevronLeft /></button>
                <button className="lb-nav right" onClick={showNextImg}><FiChevronRight /></button>
              </>
            )}

            <div className="lb-content">
              <motion.img 
                key={selectedImgIdx}
                src={additionalImages[selectedImgIdx]} 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="lb-main-img"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="lb-counter">{selectedImgIdx + 1} / {additionalImages.length}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StadiumDetails;