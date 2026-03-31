import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './PuducherryInfra1.css';
import { 
  GiBasketballBall,
  GiShuttlecock,
  GiVolleyballBall,
  GiStrongMan,
  GiTrophy,
  GiCrossedSabres,
  GiIceSkate,
  GiRollerSkate,
  GiPingPongBat
} from "react-icons/gi";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

const PuducherryStadiumDetails = () => {
  const { stadiumId } = useParams();
  const navigate = useNavigate();
  
  const [selectedImgIdx, setSelectedImgIdx] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);

  // 1. Theme Observer Logic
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
  }, [stadiumId]);

  const accentColor = isDarkMode ? '#ffb300' : '#1e4f94';

  // 2. Data mapping 
  const stadiumData = {
    'atal-bihari-stadium': {
      title: 'Atal Bihari Vajpayee',
      subtitle: 'Multipurpose Indoor Stadium',
      mainImg: '/Assets/Images/Puducherry_infra1.png',
      location: 'Uppalam, Puducherry',
      sqft: '18,500 Sq. Ft.',
      capacity: '1200+ Viewers',
      desc: 'A state-of-the-art indoor facility equipped with professional wooden flooring, perfect for Basketball, Volleyball, and Badminton championships.',
      mapLink: 'https://maps.app.goo.gl/eCdu718RvyfApVr6A',
      highlights: ['/Assets/Images/Puducherry_infra1.png', '/Assets/Images/PuducherryInfra1-1.png', '/Assets/Images/atal.png'],
      disciplines: [
        { icon: <GiBasketballBall />, name: 'Basketball', color: '#ff5722' },
        { icon: <GiShuttlecock />, name: 'Badminton', color: '#ffb300' },
        { icon: <GiVolleyballBall />, name: 'Volleyball', color: '#4caf50' }
      ]
    },
    'skating-arena': {
      title: 'Puducherry',
      subtitle: 'Skating Arena',
      mainImg: '/Assets/Images/Puducherry_infra2.png',
      location: 'Lawspet, Puducherry',
      sqft: '10,000 Sq. Ft.',
      capacity: 'Open Arena',
      desc: 'Puducherry’s premier skating rink designed for speed skating and artistic rollerskating, featuring a high-performance smooth surface.',
      mapLink: 'https://maps.app.goo.gl/H1444LXJYmPVPpyp6',
      highlights: ['/Assets/Images/Puducherry_infra2.png', '/Assets/Images/skate.png'],
      disciplines: [
        { icon: <GiIceSkate />, name: 'Speed Skating', color: '#2196f3' },
        { icon: <GiRollerSkate />, name: 'Artistic', color: '#e91e63' },
        { icon: <GiCrossedSabres />, name: 'Hockey', color: '#4caf50' }
      ]
    },
    'thavalakuppam-stadium': {
      title: 'Thavalakuppam',
      subtitle: 'Indoor Stadium',
      mainImg: '/Assets/Images/Puducherry_infra3.png',
      location: 'Thavalakuppam, Puducherry',
      sqft: '12,000 Sq. Ft.',
      capacity: '500+ Viewers',
      desc: 'A regional hub for indoor sports, facilitating training for rural athletes in sports like Kabaddi, Table Tennis, and Wrestling.',
      mapLink: 'https://maps.app.goo.gl/JCi7GtGqDkTMxpFYA',
      highlights: ['/Assets/Images/Puducherry_infra3.png', '/Assets/Images/PuducherryInfra3-1.png'],
      disciplines: [
        { icon: <GiStrongMan />, name: 'Kabaddi', color: '#ff5722' },
        { icon: <GiTrophy />, name: 'Wrestling', color: '#ffb300' },
        { icon: <GiPingPongBat />, name: 'Table Tennis', color: '#2196f3' }
      ]
    },
    'indira-gandhi-stadium': { // KEY FIXED: kebab-case
      title: 'Indira Gandhi',
      subtitle: 'Sports Complex',
      mainImg: '/Assets/Images/Infrapic1.jpeg',
      location: 'Vambakeerapalayam, Puducherry',
      sqft: '14,000 Sq. Ft.',
      capacity: '400+ Viewers',
      desc: 'A regional hub for indoor sports, facilitating training for rural athletes in sports like Athletics, Table Tennis, and Wrestling.',
      mapLink: 'https://maps.app.goo.gl/DchZRGtQpCCZmbF97',
      highlights: ['/Assets/Images/Infrapic1.jpeg', '/Assets/Images/Indira.png', '/Assets/Images/Indira2.png'], 
      disciplines: [
        { icon: <GiStrongMan />, name: 'Athletics', color: '#ff5722' },
        { icon: <GiTrophy />, name: 'Wrestling', color: '#ffb300' },
        { icon: <GiPingPongBat />, name: 'Table Tennis', color: '#2196f3' }
      ]
    },
    'rajiv-gandhi-stadium': {
      title: 'Rajiv Gandhi',
      subtitle: 'Indoor Sports Stadium',
      mainImg: '/Assets/Images/Rajiv.png', // Ensure this image exists
      location: 'Uppalam, Puducherry',
      sqft: '20,000 Sq. Ft.',
      capacity: '1500+ Viewers',
      desc: 'One of the largest indoor facilities in the Union Territory, designed to host National-level tournaments with advanced sports flooring and centralized amenities.',
      mapLink: 'https://goo.gl/maps/example4',
      highlights: ['/Assets/Images/Rajiv.png'],
      disciplines: [
        { icon: <GiCrossedSabres />, name: 'Fencing', color: '#607d8b' },
        { icon: <GiPingPongBat />, name: 'Table Tennis', color: '#e91e63' },
        { icon: <GiShuttlecock />, name: 'Badminton', color: '#ffb300' }
      ]
    },
        'aai-csr-mini-stadium-bahour': {
        title: 'AAI CSR',
        subtitle: 'Mini Stadium Bahour',
        mainImg: '/Assets/Images/Bahour.png',
        location: 'Bahour, Puducherry',
        sqft: '15,000 Sq. Ft. (Field Area)',
        capacity: '800+ Spectators',
        desc: 'Constructed under the Corporate Social Responsibility (CSR) initiative of the Airports Authority of India (AAI), this facility provides essential sporting infrastructure to the rural youth of Bahour commune.',
        mapLink: 'https://maps.app.goo.gl/BRn8k46dtjKAxM9S7', 
        highlights: ['/Assets/Images/Bahour.png'],
        disciplines: [
            { icon: <GiBasketballBall />, name: 'Basketball', color: '#ff5722' },
        { icon: <GiShuttlecock />, name: 'Badminton', color: '#ffb300' },
        { icon: <GiVolleyballBall />, name: 'Volleyball', color: '#4caf50' }
        ]
    }
  };

  const data = stadiumData[stadiumId] || stadiumData['atal-bihari-stadium'];

  // 3. Hero Slideshow logic
  useEffect(() => {
    if (!data.highlights || data.highlights.length <= 1) return;
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % data.highlights.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [data.highlights]);

  // 4. Lightbox Navigation logic
  const handleNext = useCallback((e) => {
    e?.stopPropagation();
    if (!data.highlights) return;
    setSelectedImgIdx((prev) => (prev + 1) % data.highlights.length);
  }, [data.highlights]);

  const handlePrev = useCallback((e) => {
    e?.stopPropagation();
    if (!data.highlights) return;
    setSelectedImgIdx((prev) => (prev - 1 + data.highlights.length) % data.highlights.length);
  }, [data.highlights]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedImgIdx === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setSelectedImgIdx(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImgIdx, handleNext, handlePrev]);

  return (
    <div className="stadium-details-page">
      {/* HERO SECTION */}
      <section className="stadium-hero">
        <Container>
          <Row className="align-items-center min-vh-75 flex-column-reverse flex-lg-row">
            {/* CONTENT LEFT */}
            <Col lg={6}>
              <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="stadium-info-card">
                <span className="location-tag" style={{ color: accentColor }}>
                    <i className="bi bi-geo-alt-fill"></i> {data.location}
                </span>
                <h1 className="display-4 fw-bold">{data.title} <br/><span style={{ color: accentColor }}>{data.subtitle}</span></h1>
                <p className="description-text">{data.desc}</p>
                
                <div className="stadium-specs">
                  <div className="spec-item" style={{ borderLeft: `0px solid ${accentColor}` }}>
                    <span className="label">Area Coverage</span>
                    <span className="value">{data.sqft}</span>
                  </div>
                  <div className="spec-item" style={{ borderLeft: `0px solid ${accentColor}` }}>
                    <span className="label">Capacity</span>
                    <span className="value">{data.capacity}</span>
                  </div>
                </div>

                <div className="action-row mt-4">
                  <a href={data.mapLink} target="_blank" rel="noreferrer" className="map-btn" style={{ backgroundColor: accentColor }}>
                    <i className="bi bi-map-fill me-2"></i> GET DIRECTIONS
                  </a>
                </div>
              </motion.div>
            </Col>
            
            {/* SLIDESHOW RIGHT */}
            <Col lg={6}>
              <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="hero-image-wrapper hero-slideshow-container">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={heroSlideIdx}
                    src={data.highlights?.[heroSlideIdx] || data.mainImg} 
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8 }}
                    alt={data.title} 
                  />
                </AnimatePresence>
                {data.highlights?.length > 1 && (
                  <div className="slideshow-indicators">
                    {data.highlights.map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`indicator-dot ${heroSlideIdx === idx ? 'active' : ''}`}
                        style={{ background: heroSlideIdx === idx ? accentColor : 'rgba(255,255,255,0.3)' }}
                      />
                    ))}
                  </div>
                )}
                <div className="image-accent-glow"></div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* SPORTS DNA RIBBON */}
      <section className="sports-dna-ribbon">
        <Container>
          <div className="ribbon-wrapper shadow-lg">
            <div className="ribbon-text">
              <h4>Major <span>Disciplines</span></h4>
              <p>Professional facilities for:</p>
            </div>
            <div className="sports-icons-row">
              {data.disciplines.map((sport, index) => (
                <motion.div 
                  key={index}
                  className="sport-squircle-card"
                  whileHover={{ y: -12, scale: 1.05 }}
                >
                  <div 
                    className="squircle-icon-container" 
                    style={{ '--sport-accent': sport.color, color: sport.color, fontSize: '2.5rem' }}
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

      {/* GALLERY SECTION */}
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
              VIEW FULL GALLERY <i className="bi bi-arrow-right"></i>
            </Button>
          </div>

          <Row className="g-4">
            {data.highlights?.map((img, idx) => (
              <Col md={4} key={idx}>
                <motion.div 
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  className="preview-img-card clickable-gallery"
                  onClick={() => setSelectedImgIdx(idx)}
                >
                  <img src={img} alt={`View ${idx}`} />
                  <div className="gallery-overlay"><i className="bi bi-zoom-in"></i></div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {selectedImgIdx !== null && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="lightbox-overlay" 
            onClick={() => setSelectedImgIdx(null)}
          >
            <motion.button 
                className="close-lightbox" 
                style={{ backgroundColor: accentColor }}
                onClick={(e) => { e.stopPropagation(); setSelectedImgIdx(null); }}
            >
                <FiX />
            </motion.button>

            {data.highlights?.length > 1 && (
              <>
                <button className="lb-nav left" onClick={handlePrev}><FiChevronLeft /></button>
                <button className="lb-nav right" onClick={handleNext}><FiChevronRight /></button>
              </>
            )}

            <motion.img 
                key={selectedImgIdx}
                src={data.highlights?.[selectedImgIdx]} 
                initial={{ scale: 0.8, opacity: 0 }} 
                animate={{ scale: 1, opacity: 1 }} 
                exit={{ scale: 0.8, opacity: 0 }} 
                className="lightbox-img shadow-2xl" 
                onClick={(e) => e.stopPropagation()}
            />

            <div className="lightbox-back-hint">
               {selectedImgIdx + 1} / {data.highlights?.length} | Click anywhere to go back
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PuducherryStadiumDetails;