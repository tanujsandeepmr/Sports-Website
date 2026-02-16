import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './PuducherryInfra1.css';

const PuducherryStadiumDetails = () => {
  const { stadiumId } = useParams();
  const navigate = useNavigate();
  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => { window.scrollTo(0, 0); }, [stadiumId]);

  // Data mapping for the 3 unique pages
  const stadiumData = {
    'atal-bihari-stadium': {
      title: 'Atal Bihari Vajpayee',
      subtitle: 'Multipurpose Indoor Stadium',
      mainImg: '/Assets/Images/Puducherry_infra1.png',
      location: 'Uppalam, Puducherry',
      sqft: '18,500 Sq. Ft.',
      capacity: '1200+ Viewers',
      desc: 'A state-of-the-art indoor facility equipped with professional wooden flooring, perfect for Basketball, Volleyball, and Badminton championships.',
      mapLink: 'https://goo.gl/maps/example1',
      highlights: ['/Assets/Images/Puducherry_infra1.png', '/Assets/Images/PuducherryInfra1-1.png']
    },
    'skating-arena': {
      title: 'Puducherry',
      subtitle: 'Skating Arena',
      mainImg: '/Assets/Images/Puducherry_infra2.png',
      location: 'Lawspet, Puducherry',
      sqft: '10,000 Sq. Ft.',
      capacity: 'Open Arena',
      desc: 'Puducherry’s premier skating rink designed for speed skating and artistic rollerskating, featuring a high-performance smooth surface.',
      mapLink: 'https://goo.gl/maps/example2',
      highlights: ['/Assets/Images/Puducherry_infra2.png']
    },
    'thavalakuppam-stadium': {
      title: 'Thavalakuppam',
      subtitle: 'Indoor Stadium',
      mainImg: '/Assets/Images/Puducherry_infra3.png',
      location: 'Thavalakuppam, Puducherry',
      sqft: '12,000 Sq. Ft.',
      capacity: '500+ Viewers',
      desc: 'A regional hub for indoor sports, facilitating training for rural athletes in sports like Kabaddi, Table Tennis, and Wrestling.',
      mapLink: 'https://goo.gl/maps/example3',
      highlights: ['/Assets/Images/Puducherry_infra3.png', '/Assets/Images/PuducherryInfra3-1.png']
    }
  };

  const data = stadiumData[stadiumId] || stadiumData['atal-bihari-stadium'];

  return (
    <div className="stadium-details-page">
      <section className="stadium-hero">
        <Container>
          <Row className="align-items-center min-vh-75">
            <Col lg={6}>
              <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="hero-image-wrapper">
                <img src={data.mainImg} alt={data.title} />
                <div className="image-accent-glow"></div>
              </motion.div>
            </Col>
            <Col lg={6}>
              <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="stadium-info-card">
                <span className="location-tag"><i className="bi bi-geo-alt-fill"></i> {data.location}</span>
                <h1 className="display-4 fw-bold">{data.title} <br/><span>{data.subtitle}</span></h1>
                <p className="description-text">{data.desc}</p>
                
                <div className="stadium-specs">
                  <div className="spec-item">
                    <span className="label">Area Coverage</span>
                    <span className="value">{data.sqft}</span>
                  </div>
                  <div className="spec-item">
                    <span className="label">Capacity</span>
                    <span className="value">{data.capacity}</span>
                  </div>
                </div>

                <div className="action-row mt-4">
                  <a href={data.mapLink} target="_blank" rel="noreferrer" className="map-btn">
                    <i className="bi bi-map-fill me-2"></i> GET DIRECTIONS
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
              <div className="accent-line"></div>
            </div>
            <Button variant="outline-primary" className="view-more-btn" onClick={() => navigate('/gallery')}>
              VIEW FULL GALLERY <i className="bi bi-arrow-right"></i>
            </Button>
          </div>

          <Row className="g-4">
            {data.highlights.map((img, idx) => (
              <Col md={4} key={idx}>
                <motion.div 
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  className="preview-img-card clickable-card"
                  onClick={() => setSelectedImg(img)}
                >
                  <img src={img} alt={`View ${idx}`} />
                  <div className="card-hover-icon"><i className="bi bi-zoom-in"></i></div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="lightbox-overlay" onClick={() => setSelectedImg(null)}>
            <motion.button className="close-lightbox" onClick={() => setSelectedImg(null)}><i className="bi bi-x-lg"></i></motion.button>
            <motion.img src={selectedImg} initial={{ scale: 0.5 }} animate={{ scale: 1 }} exit={{ scale: 0.5 }} className="lightbox-img" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PuducherryStadiumDetails;