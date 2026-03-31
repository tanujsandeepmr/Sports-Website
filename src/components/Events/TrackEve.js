import React, { useEffect, useState, useCallback } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  IoCalendarOutline, IoLocationOutline, IoHammerOutline, 
  IoRibbonOutline, IoConstructOutline, IoCashOutline, 
  IoImagesOutline, IoCloseOutline, IoChevronForwardOutline, IoChevronBackOutline
} from "react-icons/io5";
import './TrackEve.css';

const TrackEve = () => {
  // State for Lightbox tracking
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projects = [
    {
      type: "INAUGURATION",
      title: "Synthetic Athletic Track",
      location: "Indira Gandhi Sports Complex, Uppallam, Puducherry",
      cost: "Infrastructure Phase 1",
      icon: <IoRibbonOutline className="project-icon-top" />
    },
    {
      type: "FOUNDATION STONE",
      title: "Renovation of Synthetic Astro Turf Hockey Field & Gallery",
      location: "Indira Gandhi Sports Complex, Uppallam, Puducherry",
      cost: "Rs. 8.85 Crore",
      icon: <IoConstructOutline className="project-icon-top" />
    },
    {
      type: "FOUNDATION STONE",
      title: "Multipurpose Indoor Hall at Katterikuppam",
      location: "Mannadipet Commune, Puducherry",
      cost: "Rs. 3.53 Crore",
      icon: <IoHammerOutline className="project-icon-top" />
    },
    {
      type: "FOUNDATION STONE",
      title: "Multipurpose Indoor Hall at Murungapakkam",
      location: "Puducherry District",
      cost: "Rs. 3.53 Crore",
      icon: <IoHammerOutline className="project-icon-top" />
    },
    {
      type: "FOUNDATION STONE",
      title: "Multipurpose Indoor Hall at Avvaiyar Govt. College",
      location: "Karaikal District",
      cost: "Rs. 3.04 Crore",
      icon: <IoHammerOutline className="project-icon-top" />
    }
  ];

  const highlights = [
    { src: "/Assets/Images/track-1.png"},
    { src: "/Assets/Images/track-2.png"},
    { src: "/Assets/Images/track-3.png"},
    { src: "/Assets/Images/track-4.png"},
    { src: "/Assets/Images/track-5.png"},
    { src: "/Assets/Images/track-6.png"},
    { src: "/Assets/Images/track-8.png"},
    { src: "/Assets/Images/track-9.jpg"},
    { src: "/Assets/Images/track-10.jpg"},
    { src: "/Assets/Images/track-11.jpeg"}
  ];

  // --- LIGHTBOX NAVIGATION LOGIC ---
  const showNext = useCallback((e) => {
    e?.stopPropagation();
    setSelectedIdx((prev) => (prev + 1) % highlights.length);
  }, [highlights.length]);

  const showPrev = useCallback((e) => {
    e?.stopPropagation();
    setSelectedIdx((prev) => (prev - 1 + highlights.length) % highlights.length);
  }, [highlights.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIdx === null) return;
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'Escape') setSelectedIdx(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx, showNext, showPrev]);

  return (
    <div className="track-eve-wrapper">
      {/* --- HERO SECTION --- */}
      <section className="track-hero">
        <Container>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <Badge bg="warning" text="dark" className="px-3 py-2 mb-3 fw-bold shadow-sm">GOVERNMENT OF PUDUCHERRY</Badge>
            <h1 className="track-main-title">Infrastructure <span>Milestones</span></h1>
            <div className="track-event-meta d-flex justify-content-center gap-4 mt-3">
              <span><IoCalendarOutline /> Sunday, 1st March, 2026</span>
              <span><IoLocationOutline /> Puducherry</span>
            </div>
            <div className="title-accent-track"></div>
          </motion.div>
        </Container>
      </section>

      {/* --- CHIEF GUEST SECTION --- */}
      <section className="chief-guest-section py-5">
        <Container>
          <motion.div whileHover={{ scale: 1.01 }} className="guest-card-container shadow-lg">
            <Row className="align-items-center g-0">
              <Col md={4} className="guest-img-box">
                <div className="prime-label">Inaugurated By</div>
                <img src="/Assets/Images/modi.png" alt="PM Narendra Modi" />
              </Col>
              <Col md={8} className="p-4 p-lg-5">
                <h2 className="guest-name">Shri. Narendra Modi</h2>
                <h5 className="guest-desig">Hon'ble Prime Minister of India</h5>
                <hr className="divider-gold" />
                <p className="guest-presence-text">In the august presence of:</p>
                <div className="vip-list">
                  <span><strong>Dr. Mansukh Mandaviya</strong>, Union Minister for Youth Affairs & Sports</span>
                  <span><strong>Shri. K. Kailashnathan</strong>, Lieutenant Governor</span>
                  <span><strong>Shri. N. Rangasamy</strong>, Chief Minister</span>
                  <span><strong>Shri. A. Namassivayam</strong>, Minister for Sports & Youth Affairs</span>
                </div>
              </Col>
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* --- PROJECTS GRID --- */}
      <section className="projects-grid-section py-5">
        <Container>
          <div className="section-heading mb-5">
            <h3 className="fw-bold text-navy-track"><IoHammerOutline className="me-2 text-warning"/>Project Portfolios</h3>
            <p className="text-muted">Details of projects inaugurated on 1st March 2026.</p>
          </div>
          
          <Row className="g-4 mb-4">
            {projects.slice(0, 3).map((project, i) => (
              <Col lg={4} md={6} key={i}>
                <ProjectCard project={project} index={i} />
              </Col>
            ))}
          </Row>

          <Row className="g-4 justify-content-center">
            {projects.slice(3, 5).map((project, i) => (
              <Col lg={4} md={6} key={i + 3}>
                <ProjectCard project={project} index={i + 3} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section className="track-gallery-section py-5 bg-light-track">
        <Container>
          <div className="section-heading mb-5">
            <h3 className="fw-bold text-navy-track"><IoImagesOutline className="me-2 text-primary"/>Event Highlights</h3>
            <div className="accent-line-sm"></div>
          </div>
          <Row className="g-3">
            {highlights.map((item, idx) => (
              <Col lg={3} md={4} sm={6} key={idx}>
                <motion.div 
                  whileHover={{ y: -5, cursor: 'zoom-in' }}
                  className="gallery-thumb-card shadow-sm"
                  onClick={() => setSelectedIdx(idx)}
                >
                  <img src={item.src} alt={item.title} className="img-fluid rounded" />
                  <div className="gallery-thumb-overlay">
                    <span>{item.title}</span>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* --- LIGHTBOX OVERLAY --- */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="yh-lightbox-overlay" // Reusing your existing lightbox styles
            onClick={() => setSelectedIdx(null)}
          >
            <button className="yh-lb-btn close-btn" onClick={() => setSelectedIdx(null)}><IoCloseOutline /></button>
            <button className="yh-lb-nav-btn left" onClick={showPrev}><IoChevronBackOutline /></button>
            <button className="yh-lb-nav-btn right" onClick={showNext}><IoChevronForwardOutline /></button>

            <motion.div 
              key={selectedIdx}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="yh-lightbox-card"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={highlights[selectedIdx].src} alt="Event Detail" className="expanded-img" />
              <div className="yh-lightbox-caption">
                {highlights[selectedIdx].title}
                <div className="tiny-text opacity-75 mt-1">{selectedIdx + 1} / {highlights.length}</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProjectCard = ({ project, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="project-mini-card h-100"
  >
    <div className="mini-card-header">
      {project.icon}
      <Badge className="type-badge">{project.type}</Badge>
    </div>
    <h5 className="project-title-mini">{project.title}</h5>
    <div className="project-details-mini">
      <p><IoLocationOutline className="me-2 text-warning" />{project.location}</p>
      <p className="cost-row">
        <IoCashOutline className="me-2 text-primary" />
        Cost: <span className="bold-crore">{project.cost}</span>
      </p>
    </div>
  </motion.div>
);

export default TrackEve;