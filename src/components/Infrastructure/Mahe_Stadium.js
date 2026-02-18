import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Mahe_Stadium.css';
import { GiBasketballBall, GiShuttlecock, GiVolleyballBall, GiMeditation, GiStrongMan } from "react-icons/gi";
import { FiChevronLeft, FiChevronRight, FiX, FiMaximize2 } from "react-icons/fi";

const StadiumDetails = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedImgIdx, setSelectedImgIdx] = useState(null); // Track index for navigation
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
    '/Assets/Images/MaheInfra10.png',
    '/Assets/Images/MaheInfra2.png',
    '/Assets/Images/MaheInfra3.png',
    '/Assets/Images/MaheInfra1.png',
    '/Assets/Images/MaheInfra4.png',
    '/Assets/Images/MaheInfra5.png',
    '/Assets/Images/MaheInfra6.png',
    '/Assets/Images/MaheInfra7.png',
    '/Assets/Images/MaheInfra8.png',
    '/Assets/Images/MaheInfra9.png',
  ];

  const sportsDisciplines = [
    { icon: <GiBasketballBall />, name: "Basketball", color: "#ff5722" },
    { icon: <GiShuttlecock />, name: "Badminton", color: "#ffb300" },
    { icon: <GiVolleyballBall />, name: "Volleyball", color: "#4caf50" },
    { icon: <GiStrongMan />, name: "Kabaddi", color: "#e91e63" },
    { icon: <GiMeditation />, name: "Yoga", color: "#2196f3" }
  ];

  // 1. Hero Slideshow Auto-play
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
      {/* 1. HERO SECTION (Content Left, Slideshow Right) */}
      <section className="stadium-hero mt-0">
        <Container>
          <Row className="align-items-center min-vh-75 flex-column-reverse flex-lg-row">
            <Col lg={6}>
              <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="stadium-info-card">
                <span className="location-tag" style={{ color: accentColor }}>
                  <i className="bi bi-geo-alt-fill"></i> Mahe, Puducherry
                </span>
                <h1 className="display-4 fw-bold main-headline">
                  Mahe Indoor <br/>
                  <span style={{ color: accentColor }}>Stadium</span>
                </h1>
                <p className="description-text">
                  A premier multi-purpose sports facility designed to host state and national level indoor games. 
                  Equipped with professional-grade flooring and lighting systems to support basketball, badminton, and more.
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
                  <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="map-btn" style={{ backgroundColor: accentColor }}>
                    GET DIRECTIONS
                  </a>
                </div>
              </motion.div>
            </Col>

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

      {/* 2. SPORTS DNA RIBBON */}
      <section className="sports-dna-ribbon">
        <Container>
          <div className="ribbon-wrapper shadow-lg">
            <div className="ribbon-text">
              <h4>Sports <span>Disciplines</span></h4>
              <p>Professional training hubs for:</p>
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

      {/* 3. GALLERY SECTION */}
      <section className="gallery-preview-section">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-5">
            <div>
              <h2 className="section-title">Facility Highlights</h2>
              <div className="accent-line" style={{ backgroundColor: accentColor }}></div>
            </div>
            <Button variant="outline-primary" className="view-more-btn" onClick={() => navigate('/gallery')} style={{ borderColor: accentColor, color: accentColor }}>
              VIEW FULL GALLERY
            </Button>
          </div>
          <Row className="g-4">
            {additionalImages.map((img, idx) => (
              <Col md={4} key={idx}>
                <motion.div whileHover={{ scale: 1.03 }} className="preview-img-card clickable-gallery" onClick={() => setSelectedImgIdx(idx)}>
                  <img src={img} alt="Mahe Stadium Highlight" />
                  <div className="gallery-overlay"><FiMaximize2 /></div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 4. FULLSCREEN LIGHTBOX */}
      <AnimatePresence>
        {selectedImgIdx !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="global-lightbox">
            <div className="lightbox-backdrop" onClick={() => setSelectedImgIdx(null)} />
            
            <button className="lb-close" onClick={() => setSelectedImgIdx(null)} style={{ background: accentColor }}><FiX /></button>
            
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