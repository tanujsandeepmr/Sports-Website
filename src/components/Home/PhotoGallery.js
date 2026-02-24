import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom'; 
import '../Styles/PhotoGallery.css';

const PhotoGallery = () => {
  const navigate = useNavigate(); 
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const previewPhotos = [
    { src: "/Assets/Images/gallery1.avif", title: "Soccer Excellence", category: "FOOTBALL" },
    { src: "/Assets/Images/gallery2.jpg", title: "Speed Sprinting", category: "ATHLETICS" },
    { src: "/Assets/Images/gallery3.jpg", title: "Precision Javelin", category: "TRACK" },
    { src: "/Assets/Images/gallery4.avif", title: "Hockey Championship", category: "HOCKEY" },
  ];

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
            
            {/* Redirects to the dedicated Gallery Page */}
            <Button 
              className="btn-view-all" 
              onClick={() => navigate('/gallery')}
            >
              VIEW ALL MEMORIES
            </Button>
          </div>

          <h1 className="display-5 fw-bold mb-2 gallery-main-title">
            Capturing <span className="text-gradient">Moments of Excellence</span>
          </h1>
          <p className="gallery-subtitle mb-5 fs-5">
            Highlights from our events, tournaments, and training programs
          </p>
        </div>

        {/* PHOTO GRID - Professional Masonry Preview */}
        <Row className={`g-4 reveal-right ${isVisible ? 'active' : ''}`}>
          <Col lg={4} md={6}>
            <div className="gallery-card tall" onClick={() => navigate('/gallery')}>
              <img src={previewPhotos[0].src} alt={previewPhotos[0].title} className="gallery-img" />
              <div className="gallery-hover-overlay">
                <i className="bi bi-eye-fill me-2"></i> View Memories
              </div>
            </div>
          </Col>

          <Col lg={4} md={6}>
            <div className="d-flex flex-column h-100 gap-4">
              <div className="gallery-card half" onClick={() => navigate('/gallery')}>
                <img src={previewPhotos[1].src} alt={previewPhotos[1].title} className="gallery-img" />
                <div className="gallery-hover-overlay"><i className="bi bi-zoom-in"></i></div>
              </div>
              <div className="gallery-card half" onClick={() => navigate('/gallery')}>
                <img src={previewPhotos[2].src} alt={previewPhotos[2].title} className="gallery-img" />
                <div className="gallery-hover-overlay"><i className="bi bi-zoom-in"></i></div>
              </div>
            </div>
          </Col>

          <Col lg={4} md={12}>
            <div className="gallery-card tall" onClick={() => navigate('/gallery')}>
              <img src={previewPhotos[3].src} alt={previewPhotos[3].title} className="gallery-img" />
              <div className="gallery-hover-overlay">
                <i className="bi bi-eye-fill me-2"></i> View Memories
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      
      <div className="gallery-bg-shape"></div>
    </section>
  );
};

export default PhotoGallery;