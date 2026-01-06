import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
// 1. IMPORTS REMOVED: Deleted the problematic local imports
import '../Styles/PhotoGallery.css';

const PhotoGallery = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" className="gallery-section overflow-hidden" ref={sectionRef}>
      <Container fluid className="px-lg-5">
        
        {/* HEADER & TITLE */}
        <div className={`reveal-left ${isVisible ? 'active' : ''}`}>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div className="d-flex align-items-center">
              <div className="title-line-blue"></div>
              <span className="section-tag ms-3 fw-bold">PHOTO GALLERY</span>
            </div>
            <Button className="btn-view-all">VIEW ALL</Button>
          </div>

          <h1 className="display-5 fw-bold mb-2 gallery-main-title">
            Capturing <span className="text-gradient">Moments of Excellence</span>
          </h1>
          <p className="text-muted mb-5 fs-5">
            Highlights from our events, tournaments, and training programs
          </p>
        </div>

        {/* PHOTO GRID - Updated with absolute public paths */}
        <Row className={`g-4 reveal-right ${isVisible ? 'active' : ''}`}>
          {/* Left Column - Large Portrait */}
          <Col lg={4} md={6}>
            <div className="gallery-card tall">
              <img src="/Assets/Images/gallery1.avif" alt="Soccer Excellence" className="gallery-img" />
              <div className="gallery-hover-overlay">
                <i className="bi bi-zoom-in"></i>
              </div>
            </div>
          </Col>

          {/* Middle Column - Two Stacked Images */}
          <Col lg={4} md={6}>
            <div className="d-flex flex-column h-100 gap-4">
              <div className="gallery-card half">
                <img src="/Assets/Images/gallery2.jpg" alt="Sprinting" className="gallery-img" />
                <div className="gallery-hover-overlay">
                   <i className="bi bi-zoom-in"></i>
                </div>
              </div>
              <div className="gallery-card half">
                <img src="/Assets/Images/gallery3.jpg" alt="Javelin Throw" className="gallery-img" />
                <div className="gallery-hover-overlay">
                   <i className="bi bi-zoom-in"></i>
                </div>
              </div>
            </div>
          </Col>

          {/* Right Column - Large Portrait */}
          <Col lg={4} md={12}>
            <div className="gallery-card tall">
              <img src="/Assets/Images/gallery4.avif" alt="Hockey Team" className="gallery-img" />
              <div className="gallery-hover-overlay">
                 <i className="bi bi-zoom-in"></i>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      
      {/* Decorative Background Shape */}
      <div className="gallery-bg-shape"></div>
    </section>
  );
};

export default PhotoGallery;