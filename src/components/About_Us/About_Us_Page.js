import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
// REMOVED: useAutoSearch import (No longer needed)
import './About_Us_Page.css';

const AboutPage = () => {
  // REMOVED: useAutoSearch();
  // The Build-Time Search Index already contains the text for these sections.

  const pageHeroStyle = {
    backgroundImage:
      "linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('/Assets/Images/About_Us_Page_BG.webp')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    paddingTop: '100px',
    color: '#ffffff'
  };

  const pageVariants = {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 40 }
  };

  return (
    <motion.div
      className="about-page-wrapper"
      style={pageHeroStyle}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <Container>
        <Row className="mb-4">
          <Col md={10} lg={8}>
            
            {/* CRITICAL: Keep the IDs exactly as they are. 
               The SearchBot needs these IDs to scroll correctly.
            */}
            <section id="introduction" className="mb-5">
              <h1 className="about-heading-minimal">About Us</h1>
              <div className="about-text-minimal">
                <p className="about-lead">
                  The Directorate of Sports and Youth Affairs, Puducherry, is dedicated
                  to fostering sports excellence and youth development across the region.
                </p>
              </div>
            </section>

            <section id="mission-vision">
              <div className="about-text-minimal">
                <p>
                  We strive to create a world-class environment for athletes, providing
                  modern infrastructure, financial support, and specialized training
                  programs to help our youth achieve glory at the National and
                  International levels.
                </p>
              </div>
            </section>
            
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default AboutPage;