import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import './Yanam_Stadium.css';
import { GiBasketballBall, GiShuttlecock, GiVolleyballBall, GiStrongMan, GiSoccerField } from "react-icons/gi";
import { FaSwimmingPool } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight, FiX, FiMaximize2 } from "react-icons/fi";

const StadiumDetails = () => {
  const { facilityId } = useParams(); 
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedImgIdx, setSelectedImgIdx] = useState(null); 
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);

  // 1. Facility Data Mapping - KEYS UPDATED TO MATCH ROUTES
  const facilityData = {
    // This key matches '/infrastructure/yanam/indoor-stadium' or the 'sports-complex' path
    'sports-complex': {
      title: "Yanam Indoor",
      subtitle: "Stadium",
      location: "YSR Sports Complex, Yanam",
      desc: "A premier multi-purpose sports facility designed to host state and national level indoor games. Equipped with professional-grade flooring and lighting systems to support basketball, badminton, and more.",
      area: "12,500 Sq. Ft.",
      capacity: "500+",
      map: "https://www.google.com/maps?q=Yanam+Indoor+Stadium",
      images: ['/Assets/Images/Infrapic3.jpg', '/Assets/Images/YSR.png', '/Assets/Images/YSR1.png'],
      disciplines: [
        { icon: <GiBasketballBall />, name: "Basketball", color: "#ff5722" },
        { icon: <GiShuttlecock />, name: "Badminton", color: "#ffb300" },
        { icon: <GiVolleyballBall />, name: "Volleyball", color: "#4caf50" }
      ]
    },
    'mini-stadium': {
      title: "AAI CSR Mini",
      subtitle: "Stadium Bahour",
      location: "Bahour, Yanam District",
      desc: "Developed under CSR initiatives, this facility provides critical infrastructure for local football and athletic training for rural youth.",
      area: "45,000 Sq. Ft.",
      capacity: "1200+",
      map: "https://www.google.com/maps?q=AAI+CSR+Mini+Stadium+Bahour",
      images: ['/Assets/Images/aai.png'],
      disciplines: [
        { icon: <GiSoccerField />, name: "Football", color: "#4caf50" },
        { icon: <GiStrongMan />, name: "Athletics", color: "#ff5722" }
      ]
    },
    'kanakalapeta-indoor': {
      title: "Multi Purpose Sports Facility",
      subtitle: "Kanakalapeta",
      location: "Kanakalapeta, Yanam",
      desc: "An indoor community training center focusing on grassroots development of badminton and table tennis for the local community.",
      area: "8,000 Sq. Ft.",
      capacity: "200+",
      map: "https://www.google.com/maps?q=AAI+CSR+Yanam+Kanakalapeta",
      images: ['/Assets/Images/aai1.png'],
      disciplines: [
        { icon: <GiShuttlecock />, name: "Badminton", color: "#ffb300" },
        { icon: <GiVolleyballBall />, name: "Volleyball", color: "#4caf50" }
      ]
    },
    'outdoor-stadium': {
      title: "Yanam Outdoor",
      subtitle: "Stadium",
      location: "Main Road, Yanam",
      desc: "The primary outdoor arena for the district, featuring a multi-lane running track and a field for football and district-level sports meets.",
      area: "2.5 Acres",
      capacity: "3000+",
      map: "https://www.google.com/maps?q=Yanam+Outdoor+Stadium",
      images: ['/Assets/Images/Yanamout.png'],
      disciplines: [
        { icon: <GiSoccerField />, name: "Football", color: "#4caf50" },
        { icon: <GiStrongMan />, name: "Athletics", color: "#ff5722" },
        { icon: <GiStrongMan />, name: "Kabaddi", color: "#e91e63" }
      ]
    },
    'swimming-pool': {
      title: "Swimming Pool",
      subtitle: "Yanam",
      location: "Near Ferry Road, Yanam",
      desc: "A standardized swimming facility offering training programs for various age groups and hosting local aquatic championships.",
      area: "Olympic Style",
      capacity: "Open Deck",
      map: "https://www.google.com/maps?q=Swimming+Pool+Yanam",
      images: ['/Assets/Images/Yanamswim.png'],
      disciplines: [
        { icon: <FaSwimmingPool />, name: "Swimming", color: "#00bcd4" },
        { icon: <FaSwimmingPool />, name: "Water Polo", color: "#2196f3" }
      ]
    }
  };

  // Logic Fix: Use facilityId directly to fetch data
  const currentData = facilityData[facilityId] || facilityData['sports-complex'];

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
  }, [facilityId]);

  const accentColor = isDarkMode ? '#ffb300' : '#1e4f94';

  useEffect(() => {
    setHeroSlideIdx(0); // Reset slide on facility change
    if (currentData.images.length <= 1) return;
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % currentData.images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [currentData.images]);

  const showNextImg = useCallback((e) => {
    e?.stopPropagation();
    setSelectedImgIdx((prev) => (prev + 1) % currentData.images.length);
  }, [currentData.images.length]);

  const showPrevImg = useCallback((e) => {
    e?.stopPropagation();
    setSelectedImgIdx((prev) => (prev - 1 + currentData.images.length) % currentData.images.length);
  }, [currentData.images.length]);

  return (
    <div className="stadium-details-page pt-0">
      <section className="stadium-hero mt-0">
        <Container>
          <Row className="align-items-center min-vh-75 flex-column-reverse flex-lg-row">
            <Col lg={6}>
              <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} key={facilityId} className="stadium-info-card">
                <span className="location-tag" style={{ color: accentColor }}>
                  <i className="bi bi-geo-alt-fill"></i> {currentData.location}
                </span>
                <h1 className="display-4 fw-bold main-headline">
                  {currentData.title} <br/>
                  <span style={{ color: accentColor }}>{currentData.subtitle}</span>
                </h1>
                <p className="description-text">{currentData.desc}</p>
                <div className="stadium-specs">
                  <div className="spec-item">
                    <span className="label">Coverage</span>
                    <span className="value">{currentData.area}</span>
                  </div>
                  <div className="spec-item">
                    <span className="label">Capacity</span>
                    <span className="value">{currentData.capacity}</span>
                  </div>
                </div>
                <div className="action-row mt-4">
                  <a href={currentData.map} target="_blank" rel="noreferrer" className="map-btn" style={{ backgroundColor: accentColor }}>
                    GET DIRECTIONS
                  </a>
                </div>
              </motion.div>
            </Col>

            <Col lg={6}>
              <div className="hero-slideshow-container">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={`${facilityId}-${heroSlideIdx}`}
                    src={currentData.images[heroSlideIdx]} 
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8 }}
                    className="hero-main-slide"
                  />
                </AnimatePresence>
                {currentData.images.length > 1 && (
                  <div className="slide-progress-dots">
                    {currentData.images.map((_, idx) => (
                      <div key={idx} className={`dot ${heroSlideIdx === idx ? 'active' : ''}`} style={{ background: heroSlideIdx === idx ? accentColor : 'rgba(255,255,255,0.3)' }} />
                    ))}
                  </div>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="sports-dna-ribbon">
        <Container>
          <div className="ribbon-wrapper shadow-lg">
            <div className="ribbon-text">
              <h4>Facility <span>Disciplines</span></h4>
              <p>Key sports supported here:</p>
            </div>
            <div className="sports-icons-row">
              {currentData.disciplines.map((sport, index) => (
                <motion.div key={index} className="sport-squircle-card" whileHover={{ y: -10 }}>
                  <div className="squircle-icon-container" style={{ color: sport.color }}>{sport.icon}</div>
                  <span className="sport-name">{sport.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="gallery-preview-section">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-5">
            <div>
              <h2 className="section-title">Visual Highlights</h2>
              <div className="accent-line" style={{ backgroundColor: accentColor }}></div>
            </div>
            <Button variant="outline-primary" className="view-more-btn" onClick={() => navigate('/gallery')} style={{ borderColor: accentColor, color: accentColor }}>
              VIEW FULL GALLERY
            </Button>
          </div>
          <Row className="g-4">
            {currentData.images.map((img, idx) => (
              <Col md={4} key={idx}>
                <motion.div whileHover={{ scale: 1.03 }} className="preview-img-card clickable-gallery" onClick={() => setSelectedImgIdx(idx)}>
                  <img src={img} alt="Highlight" />
                  <div className="gallery-overlay"><FiMaximize2 /></div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <AnimatePresence>
        {selectedImgIdx !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="global-lightbox">
            <div className="lightbox-backdrop" onClick={() => setSelectedImgIdx(null)} />
            <button className="lb-close" onClick={() => setSelectedImgIdx(null)} style={{ background: accentColor }}><FiX /></button>
            {currentData.images.length > 1 && (
              <>
                <button className="lb-nav left" onClick={showPrevImg}><FiChevronLeft /></button>
                <button className="lb-nav right" onClick={showNextImg}><FiChevronRight /></button>
              </>
            )}
            <div className="lb-content">
              <motion.img 
                key={selectedImgIdx}
                src={currentData.images[selectedImgIdx]} 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="lb-main-img"
              />
              <div className="lb-counter">{selectedImgIdx + 1} / {currentData.images.length}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StadiumDetails;