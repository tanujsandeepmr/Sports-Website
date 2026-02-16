import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Mahe_Stadium.css';

const StadiumDetails = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);
  // 1. Logic to check the current theme
const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

// 2. Define the color based on that check
const locationColor = isDark ? '#ffb300' : '#1e4f94'; // Gold for dark, Blue for light

  // 1. Monitor Theme Changes
  useEffect(() => {
    window.scrollTo(0, 0);

    // Initial check
    const checkTheme = () => {
      const theme = document.documentElement.getAttribute('data-theme');
      setIsDarkMode(theme === 'dark');
    };
    checkTheme();

    // Observe changes to the 'data-theme' attribute
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => observer.disconnect();
  }, []);

  // Define dynamic colors based on theme
  const accentColor = isDarkMode ? '#ffb300' : '#1e4f94';

  const additionalImages = [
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

  return (
    <div className="stadium-details-page">
      <section className="stadium-hero">
        <Container>
          <Row className="align-items-center min-vh-75">
            <Col lg={6} className="mb-4 mb-lg-0">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="hero-image-wrapper"
              >
                <img src="/Assets/Images/MaheInfra10.png" alt="Stadium Main" />
                <div className="image-accent-glow"></div>
              </motion.div>
            </Col>
            <Col lg={6}>
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="stadium-info-card"
              >
                {/* Fixed Location Tag using Logic Check */}
                <span 
                  className="location-tag" 
                  style={{ 
                    color: accentColor, 
                    fontWeight: '700', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px',
                    transition: 'color 0.3s ease'
                  }}
                >
                  <i className="bi bi-geo-alt-fill" style={{ fontSize: '1.2rem' }}></i> 
                  Mahe, Puducherry
                </span>

                <h1 className="display-4 fw-bold main-headline">
                  Mahe Indoor <br/>
                  <span style={{ color: accentColor }}>Stadium</span>
                </h1>

                <p className="description-text">
                  A premier multi-purpose sports facility designed to host state and national level indoor games. 
                  Equipped with professional-grade flooring and lighting systems to support badminton, volleyball, and more.
                </p>
                
                <div className="stadium-specs">
                  <div className="spec-item" style={{ borderLeft: `4px solid ${accentColor}`, paddingLeft: '15px' }}>
                    <span className="label">Area Coverage</span>
                    <span className="value">12,500 Sq. Ft.</span>
                  </div>
                  <div className="spec-item" style={{ borderLeft: `4px solid ${accentColor}`, paddingLeft: '15px' }}>
                    <span className="label">Seating Capacity</span>
                    <span className="value">500+</span>
                  </div>
                </div>

                <div className="action-row mt-4">
                  <a 
                    href="https://maps.google.com/?q=Mahe+Indoor+Stadium" 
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
                  className="preview-img-card"
                >
                  <img src={img} alt={`View ${idx}`} />
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default StadiumDetails;