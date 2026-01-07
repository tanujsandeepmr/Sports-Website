import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col, Button, Modal } from 'react-bootstrap';
import '../Styles/PhotoGallery.css';

const PhotoGallery = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const sectionRef = useRef(null);

   const allPhotos = [
    { src: "/Assets/Images/gallery1.avif", title: "Soccer Excellence", category: "FOOTBALL" },
    { src: "/Assets/Images/gallery2.jpg", title: "Speed Sprinting", category: "ATHLETICS" },
    { src: "/Assets/Images/gallery3.jpg", title: "Precision Javelin", category: "TRACK" },
    { src: "/Assets/Images/gallery4.avif", title: "Hockey Championship", category: "HOCKEY" },
    { src: "/Assets/Images/gallery5.jpg", title: "Cricketing Spirit", category: "CRICKET" },
    { src: "/Assets/Images/gallery6.avif", title: "Tennis Tournament", category: "TENNIS" }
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
            {/* View All Button triggers Modal */}
            <Button className="btn-view-all" onClick={() => setShowModal(true)}>VIEW ALL</Button>
          </div>

          <h1 className="display-5 fw-bold mb-2 gallery-main-title">
            Capturing <span className="text-gradient">Moments of Excellence</span>
          </h1>
          <p className="text-muted mb-5 fs-5">
            Highlights from our events, tournaments, and training programs
          </p>
        </div>

        {/* PHOTO GRID - Displays first 4 items */}
        <Row className={`g-4 reveal-right ${isVisible ? 'active' : ''}`}>
          <Col lg={4} md={6}>
            <div className="gallery-card tall">
              <img src={allPhotos[0].src} alt={allPhotos[0].title} className="gallery-img" />
              <div className="gallery-hover-overlay">
                <i className="bi bi-zoom-in"></i>
              </div>
            </div>
          </Col>

          <Col lg={4} md={6}>
            <div className="d-flex flex-column h-100 gap-4">
              <div className="gallery-card half">
                <img src={allPhotos[1].src} alt={allPhotos[1].title} className="gallery-img" />
                <div className="gallery-hover-overlay">
                   <i className="bi bi-zoom-in"></i>
                </div>
              </div>
              <div className="gallery-card half">
                <img src={allPhotos[2].src} alt={allPhotos[2].title} className="gallery-img" />
                <div className="gallery-hover-overlay">
                   <i className="bi bi-zoom-in"></i>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={4} md={12}>
            <div className="gallery-card tall">
              <img src={allPhotos[3].src} alt={allPhotos[3].title} className="gallery-img" />
              <div className="gallery-hover-overlay">
                 <i className="bi bi-zoom-in"></i>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* VIEW ALL MODAL */}
      <Modal 
        show={showModal} 
        onHide={() => setShowModal(false)} 
        size="xl" 
        centered 
        contentClassName="fun-modal-content"
      >
        <Modal.Header closeButton className="fun-modal-header border-0">
          <div>
            <span className="section-tag text-navy fw-bold letter-spacing-2">MEMORIES</span>
            <h2 className="text-navy fw-black mt-2">Captured Moments</h2>
          </div>
        </Modal.Header>
        <Modal.Body className="p-4 px-lg-5 pb-5">
          <Row className="g-4">
            {allPhotos.map((photo, index) => {
              const colorScheme = `color-scheme-${(index % 4) + 1}`;
              
              return (
                <Col lg={4} md={6} key={index}>
                  <div 
                    className={`fun-card ${colorScheme}`}
                    style={{ 
                        backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.5)), url(${photo.src})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                  >
                    {/* Sharp Glass Overlay */}
                    <div className="fun-card-glass"></div>
                    
                    <div className="fun-date-pill">
                      <span className="m">SPORT</span>
                      <span className="d">{photo.category}</span>
                    </div>

                    <div className="fun-content mt-auto">
                      <h5 className="fw-bold text-white mb-0">{photo.title}</h5>
                    </div>

                    {/* Background Icon */}
                    <div className="fun-icon-bg">
                      <i className="bi bi-camera-fill"></i>
                    </div>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Modal.Body>
      </Modal>
      
      <div className="gallery-bg-shape"></div>
    </section>
  );
};

export default PhotoGallery;