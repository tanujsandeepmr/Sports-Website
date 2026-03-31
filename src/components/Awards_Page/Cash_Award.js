import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { GiTrophy, GiMoneyStack } from "react-icons/gi";
import { IoCloseOutline, IoArrowBack, IoArrowForward } from "react-icons/io5"; 
import './Cash_Award.css'; 

const CashAwards = () => {
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  useEffect(() => { 
    window.scrollTo(0, 0); 
  }, []);

  // Variables for the new card
  const accentColor = "#ffc107";
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const galleryImages = [
    { src: "/Assets/Images/cash1.png", alt: "Inauguration", caption: "Hon'ble CM & LG at the Event" },
    { src: "/Assets/Images/cash2.png", alt: "Award Distribution", caption: "Athlete Felicitation" },
    { src: "/Assets/Images/cash3.png", alt: "Group Photo", caption: "The Meritorious Awardees" },
    { src: "/Assets/Images/cash4.png", alt: "Ceremony", caption: "Kamban Kalaiarangam Venue" }
  ];

  const handleNext = useCallback(() => {
    setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  const handlePrev = useCallback(() => {
    setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, [galleryImages.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeImageIndex === null) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") setActiveImageIndex(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImageIndex, handleNext, handlePrev]);

  return (
    <div className="awards-page-wrapper">
      {/* 1. HERO SECTION */}
      <section className="awards-hero cash-hero">
        <Container className="text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge bg="warning" text="dark" className="mb-3 px-4 py-2 fw-bold shadow-sm">
              GOVERNMENT OF PUDUCHERRY
            </Badge>
            <h1 className="awards-main-title text-white">CASH AWARD <span>PRESENTATION 2026</span></h1>
            <p className="awards-date-label opacity-75">Tuesday, 10th March 2026 | 11:00 A.M.</p>
          </motion.div>
        </Container>
      </section>

      <Container className="py-5">
        
        {/* 2. MSP CASH AWARDS HIGHLIGHT CARD */}
        <Row className="mb-5 justify-content-center">
          <Col lg={8}>
            <motion.div 
              variants={itemVariants} 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bento-card highlight-card p-4 shadow-sm"
              style={{ background: '#fff', borderRadius: '15px', position: 'relative', overflow: 'hidden', borderLeft: `5px solid ${accentColor}` }}
            >
              <GiTrophy className="float-icon" style={{ color: accentColor, position: 'absolute', right: '20px', top: '20px', fontSize: '3rem', opacity: '0.2' }} />
              <h3 className="fw-bold mb-3" style={{ color: "#001f3f" }}>MSP Cash Awards</h3> 
              
              <p className="lead-text" style={{ color: "#444", fontWeight: "500", fontSize: '1.05rem' }}>
                The scheme for grant of cash to medal winners of resident of the UT of Puducherry 
                in various sports and events organized by the Ministry of Youth Affairs and Sports 
                (MoYAS) has been proposed and the guidelines submitted for approval.
              </p>
              
              <div className="status-tag d-inline-block mt-3 px-3 py-1 bg-light rounded fw-bold" style={{ borderLeft: `4px solid ${accentColor}`, color: "#333" }}>
                Scheme 2025
              </div>
            </motion.div>
          </Col>
        </Row>

        {/* 3. MAIN CONTENT ROW */}
        <Row className="g-5 position-relative">
          
          {/* STICKY PHOTO COLUMN */}
          <Col lg={5} className="sticky-column-wrapper">
            <div className="sticky-content-box">
              <div className="awards-photo-masonry">
                <Row className="g-3">
                  <Col xs={12}>
                    <motion.div 
                      whileHover={{ scale: 1.02 }} 
                      className="masonry-item aw-large cursor-pointer shadow-sm"
                      onClick={() => setActiveImageIndex(0)}
                    >
                      <img src={galleryImages[0].src} alt={galleryImages[0].alt} />
                      <div className="img-caption">{galleryImages[0].caption}</div>
                    </motion.div>
                  </Col>
                  
                  {galleryImages.slice(1, 4).map((img, idx) => (
                    <Col xs={4} key={idx}>
                      <motion.div 
                        whileHover={{ scale: 1.05 }} 
                        className="masonry-item aw-small-fixed cursor-pointer shadow-sm"
                        onClick={() => setActiveImageIndex(idx + 1)}
                      >
                        <img src={img.src} alt={img.alt} />
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              </div>

              {/* FIXED YELLOW BADGE */}
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ repeat: Infinity, duration: 3 }}
                className="awards-status-badge shadow-lg"
              >
                <div className="badge-circle-icon">
                  <GiTrophy size={30} />
                  <span>2026</span>
                </div>
                <div className="badge-text-info">
                  <span className="d-block fw-900">10 MARCH</span>
                  <small>MERITORIOUS PERSONS</small>
                </div>
              </motion.div>
            </div>
          </Col>

          {/* SCROLLING CONTENT COLUMN */}
          <Col lg={7}>
            <motion.div 
              initial={{ opacity: 0, x: 30 }} 
              animate={{ opacity: 1, x: 0 }} 
              className="awards-content-card"
            >
              <div className="dept-header mb-4 text-center">
                <h6 className="fw-bold mb-0">DIRECTORATE OF SPORTS AND YOUTH AFFAIRS</h6>
                <h5 className="fw-900 text-navy">SPORTS DEVELOPMENT AUTHORITY OF PUDUCHERRY</h5>
                <p className="small text-muted mb-0">PKC Educational Complex, Anna Nagar, Puducherry</p>
                <p className="small text-muted">Venue: Kamban Kalaiarangam, Puducherry</p>
              </div>

              <div className="awards-body-text">
                <div className="lead-invite p-4 mb-4 border-start border-4 border-warning bg-light rounded-end">
                  Presentation of <strong>Cash Awards</strong> to the Meritorious Sports persons of U.T. of Puducherry for their achievements at International, National, and South Zonal Competitions.
                </div>

                <div className="dignitary-list mb-4">
                  <h5 className="fw-bold text-navy border-bottom pb-2 mb-3">Guests of Honour</h5>
                  {[
                    { name: "Thiru. K. Kailashanathan", role: "Hon'ble Lieutenant Governor (Chief Guest)" },
                    { name: "Thiru. N. Rangasamy", role: "Hon'ble Chief Minister (Presiding Officer)" },
                    { name: "Thiru. Selvam. R", role: "Hon'ble Speaker" },
                    { name: "Thiru. A. Namassivayam", role: "Hon'ble Minister for Sports & Youth Affairs" },
                    { name: "Thiru. C. Djeacoumar", role: "Hon'ble Minister for Agriculture & President, POA" }
                  ].map((guest, i) => (
                    <div className="guest-item py-2 border-bottom border-light" key={i}>
                      <strong className="text-dark d-block">{guest.name}</strong>
                      <small className="text-muted text-uppercase fw-bold" style={{fontSize: '0.7rem'}}>{guest.role}</small>
                    </div>
                  ))}
                </div>

                <div className="victory-highlight p-4 shadow-sm text-white">
                  <h4 className="fw-900 d-flex align-items-center mb-2">
                    <GiMoneyStack className="me-3" /> DIRECT BENEFIT TRANSFER
                  </h4>
                  <p className="mb-0 small opacity-90">
                    Recognizing top-tier performance in various Sports and Games, providing financial support to fuel the future of Puducherry's athletic talent.
                  </p>
                </div>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>

      {/* 4. LIGHTBOX */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="lightbox-overlay">
            <div className="lightbox-backdrop" onClick={() => setActiveImageIndex(null)} />
            <button className="lightbox-close" onClick={() => setActiveImageIndex(null)}><IoCloseOutline /></button>
            <button className="lightbox-nav-btn prev" onClick={handlePrev}><IoArrowBack /></button>
            <motion.div key={activeImageIndex} initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="lightbox-content">
              <img src={galleryImages[activeImageIndex].src} className="lightbox-img" alt="Enlarged" />
              <div className="lightbox-caption">{galleryImages[activeImageIndex].caption}</div>
            </motion.div>
            <button className="lightbox-nav-btn next" onClick={handleNext}><IoArrowForward /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CashAwards;