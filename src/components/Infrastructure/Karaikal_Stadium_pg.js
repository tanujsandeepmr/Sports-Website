import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Karaikal_Stadium_pg.css';

const StadiumDetails = () => {
  const navigate = useNavigate();

  // Scroll to top on load
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const additionalImages = [
    '/Assets/Images/Karaikal_Stadium.jpeg',
    '/Assets/Images/Karaikal stadium.jpeg',
    '/Assets/Images/Karaikal stadium indoor.jpeg',
  ];

  return (
    <div className="stadium-details-page">
      {/* 1. HERO SECTION: Image Left, Content Right */}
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
                <span className="location-tag"><i className="bi bi-geo-alt-fill"></i> Karaikal, Puducherry</span>
                <h1 className="display-4 fw-bold">Karaikal Indoor <br/><span>Stadium</span></h1>
                <p className="description-text">
                  A premier multi-purpose sports facility designed to host state and national level indoor games. 
                  Equipped with professional-grade flooring and lighting systems to support badminton, volleyball, and more.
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
                  <a href="https://maps.app.goo.gl/YourMapLink" target="_blank" rel="noreferrer" className="map-btn">
                    <i className="bi bi-map"></i> View on Google Maps
                  </a>
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 2. GALLERY PREVIEW SECTION */}
      <section className="gallery-preview-section">
        <Container>
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <h2 className="section-title">Facility Highlights</h2>
              <div className="accent-line"></div>
            </div>
            <Button variant="outline-primary" className="view-more-btn" onClick={() => navigate('/gallery')}>
              VIEW FULL GALLERY <i className="bi bi-arrow-right"></i>
            </Button>
          </div>

          <Row className="g-4">
            {additionalImages.map((img, idx) => (
              <Col md={4} key={idx}>
                <motion.div 
                  whileHover={{ y: -10 }}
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