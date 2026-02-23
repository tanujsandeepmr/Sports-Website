import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { GiTrophyCup, GiMedal, GiVolleyballBall } from "react-icons/gi";
import { IoCloseOutline, IoArrowBack, IoArrowForward } from "react-icons/io5"; // Install react-icons/io5
import './Awards_Page.css';

const AwardsPage = () => {
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const py1_team = ["Ms. V. Revathy", "Ms. V. Swetha"];
  const py2_team = ["Ms. M. Gnanasowendari", "Ms. N. Mahalakshmi"];

  // Gallery Data
  const galleryImages = [
    { src: "/Assets/Images/award2.png", alt: "Victory Moment", caption: "Medal Ceremony", size: "aw-large" },
    { src: "/Assets/Images/award1.png", alt: "Team PY-1", caption: " Team PY-1 ", size: "aw-small" },
    { src: "/Assets/Images/award4.png", alt: "Match Action", caption: " Standings ", size: "aw-small" },
    { src: "/Assets/Images/award3.png", alt: "Official Team Photo", caption: "Official Delegation", size: "aw-wide" }
  ];

  // Navigation Logic
  const handleNext = useCallback(() => {
    setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  const handlePrev = useCallback(() => {
    setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, [galleryImages.length]);

  const closeLightbox = () => setActiveImageIndex(null);

  // Keyboard Event Listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeImageIndex === null) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") closeLightbox();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImageIndex, handleNext, handlePrev]);

  return (
    <div className="awards-page-wrapper">
      {/* 1. PRESTIGE HEADER */}
      <section className="awards-hero">
        <Container className="text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge bg="warning" text="dark" className="mb-3 px-4 py-2 fw-bold shadow-sm">
              ACHIEVEMENT REPORT 
            </Badge>
            <h1 className="awards-main-title">KHELO INDIA <span>BEACH GAMES 2026</span></h1>
            <p className="awards-date-label opacity-75">13-02-2026</p>
          </motion.div>
        </Container>
      </section>

      <Container className="py-5">
        <Row className="g-5">
          {/* 2. MAIN ANNOUNCEMENT CONTENT */}
          <Col lg={7} className="order-lg-2">
            <motion.div 
              initial={{ opacity: 0, x: -30 }} 
              animate={{ opacity: 1, x: 0 }} 
              className="awards-content-card"
            >
              <div className="dept-header mb-4">
                <h6 className="fw-bold mb-0">GOVERNMENT OF PUDUCHERRY</h6>
                <h5 className="fw-900 text-navy">DIRECTORATE OF SPORTS AND YOUTH AFFAIRS</h5>
                <p className="small text-muted">PKC Educational Complex, Anna Nagar, Puducherry – 605 005</p>
              </div>

              <div className="awards-body-text">
                <p className="lead fw-bold text-navy">
                  Immense pride for the Union Territory of Puducherry as our Beach Volleyball (Women) Team shines at Diu.
                </p>
                <p>
                  The Puducherry Beach Volleyball (Women) Team participated in the <b>Khelo India Beach Games 2026 </b> 
                  held at Diu Union Territory of Dadra & Nagar Haveli and Daman & Diu from <b>05th to 08th January 2026</b>.
                </p>

                <div className="team-roster-box p-4 my-4">
                  <h5 className="fw-bold mb-3 d-flex align-items-center">
                    <GiVolleyballBall className="me-2 text-navy" /> Representing Teams
                  </h5>
                  <Row>
                    <Col sm={6}>
                      <div className="team-tag py-1">PY–1</div>
                      <ul className="list-unstyled">
                        {py1_team.map(name => <li key={name} className="fw-bold text-secondary">• {name}</li>)}
                      </ul>
                    </Col>
                    <Col sm={6}>
                      <div className="team-tag py-1">PY–2</div>
                      <ul className="list-unstyled">
                        {py2_team.map(name => <li key={name} className="fw-bold text-secondary">• {name}</li>)}
                      </ul>
                    </Col>
                  </Row>
                </div>

                <div className="victory-highlight p-4 shadow-sm">
                  <h4 className="fw-900 d-flex align-items-center">
                    <GiMedal className="silver-medal" /> SILVER MEDAL SECURED
                  </h4>
                  <p className="mb-0">
                    The Directorate is proud to share that the <b>PY–1 Team (Ms. V. Revathy & Ms. V. Swetha) </b> 
                    secured the Silver Medal in Beach Volleyball (Women) at KIBG 2026.
                  </p>
                </div>

                <p className="mt-4 italic-praise">
                  Their outstanding performance, teamwork, and dedication have brought great pride and honour to 
                  the Union Territory of Puducherry. This achievement is a testament to their hard work.
                </p>
              </div>
            </motion.div>
          </Col>

          {/* 3. PHOTO GRID SIDEBAR */}
          <Col lg={5}>
            <div className="awards-photo-masonry">
              {/* Large Image */}
              <motion.div 
                whileHover={{ scale: 1.02 }} 
                className="masonry-item aw-large cursor-pointer"
                onClick={() => setActiveImageIndex(0)}
              >
                <img src={galleryImages[0].src} alt={galleryImages[0].alt} />
                <div className="img-caption">{galleryImages[0].caption}</div>
              </motion.div>
              
              <Row className="g-3 mt-1">
                <Col xs={6}>
                  <motion.div 
                    whileHover={{ scale: 1.05 }} 
                    className="masonry-item aw-small cursor-pointer"
                    onClick={() => setActiveImageIndex(1)}
                  >
                    <img src={galleryImages[1].src} alt={galleryImages[1].alt} />
                  </motion.div>
                </Col>
                <Col xs={6}>
                  <motion.div 
                    whileHover={{ scale: 1.05 }} 
                    className="masonry-item aw-small cursor-pointer"
                    onClick={() => setActiveImageIndex(2)}
                  >
                    <img src={galleryImages[2].src} alt={galleryImages[2].alt} />
                  </motion.div>
                </Col>
                <Col xs={12}>
                  <motion.div 
                    whileHover={{ scale: 1.02 }} 
                    className="masonry-item aw-wide cursor-pointer"
                    onClick={() => setActiveImageIndex(3)}
                  >
                    <img src={galleryImages[3].src} alt={galleryImages[3].alt} />
                  </motion.div>
                </Col>
              </Row>
            </div>
            
            <motion.div 
              animate={{ y: [0, -15, 0] }} 
              transition={{ repeat: Infinity, duration: 3 }}
              className="floating-trophy shadow-lg"
            >
              <GiTrophyCup />
              <span>KIBG 2026</span>
            </motion.div>
          </Col>
        </Row>
      </Container>

      {/* 4. LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
          >
            <div className="lightbox-backdrop" onClick={closeLightbox} />
            
            <button className="lightbox-close" onClick={closeLightbox}>
              <IoCloseOutline />
            </button>

            <button className="lightbox-nav-btn prev" onClick={handlePrev}>
              <IoArrowBack />
            </button>

            <motion.div 
              key={activeImageIndex}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="lightbox-content"
            >
              <img 
                src={galleryImages[activeImageIndex].src} 
                alt={galleryImages[activeImageIndex].alt} 
                className="lightbox-img"
              />
              <div className="lightbox-caption">
                {galleryImages[activeImageIndex].caption}
              </div>
            </motion.div>

            <button className="lightbox-nav-btn next" onClick={handleNext}>
              <IoArrowForward />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AwardsPage;