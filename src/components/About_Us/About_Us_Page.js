import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { IoShieldCheckmarkOutline, IoFlaskOutline, IoConstructOutline, IoTimeOutline } from "react-icons/io5";
import './About_Us_Page.css';

const AboutPage = () => {
  const pageHeroStyle = {
    backgroundImage: "linear-gradient(rgba(10, 25, 47, 0.85), rgba(10, 25, 47, 0.95)), url('/Assets/Images/About_Us_Page_BG.webp')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    paddingTop: '120px',
    color: '#ffffff'
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div className="about-page-wrapper" style={pageHeroStyle}>
      {/* Subtle Patriotic Accent Background */}
      <div className="patriotic-blur-glow"></div>

      <Container className="pb-5">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* --- HERO HEADER --- */}
          <Row className="mb-5">
            <Col lg={8}>
              <Badge className="about-badge mb-3">SINCE 2023</Badge>
              <h1 className="about-main-title">THE DIRECTORATE OF <span> SPORTS AND YOUTH AFFAIRS</span></h1>
              <div className="title-underline-gold"></div>
              <p className="about-lead-pro mt-4">
                The torchbearer for development and promotion of sports and games in Puducherry.
              </p>
            </Col>
          </Row>

          {/* --- HISTORY SECTION --- */}
          <Row className="g-4 mb-5">
            <Col md={6}>
              <motion.div variants={itemVariants} className="about-glass-card h-100">
                <div className="card-icon-header">
                  <IoTimeOutline /> <h3>Our History</h3>
                </div>
                <p>
                  Established in the year 2023, the Directorate of Sports and Youth Affairs (DSYA) 
                  was created to spearhead the sports movement in Puducherry. We cover all areas 
                  pertaining to the promotion and development of sports through quality infrastructure 
                  and specialized youth welfare programmes.
                </p>
              </motion.div>
            </Col>

            <Col md={6}>
              <motion.div variants={itemVariants} className="about-glass-card h-100 border-gold">
                <div className="card-icon-header gold-text">
                  <IoFlaskOutline /> <h3>Innovation & Tech</h3>
                </div>
                <p>
                  Apart from infrastructure, DSYA takes up activities to bring in latest technologies 
                  and innovations in sport. Our goal is to provide that winning edge to all sports 
                  persons of Puducherry to compete at the highest levels.
                </p>
              </motion.div>
            </Col>
          </Row>

          {/* --- MISSION CORE VALUES --- */}
          <Row className="g-4">
            <Col lg={4} md={6}>
              <motion.div variants={itemVariants} className="feature-item">
                <IoConstructOutline className="feature-icon" />
                <h4>Quality Infrastructure</h4>
                <p>Developing proper, world-class athletic environments across all four districts.</p>
              </motion.div>
            </Col>
            <Col lg={4} md={6}>
              <motion.div variants={itemVariants} className="feature-item">
                <IoShieldCheckmarkOutline className="feature-icon" />
                <h4>Youth Welfare</h4>
                <p>Fostering facilities and programmes dedicated to the empowerment of our youth.</p>
              </motion.div>
            </Col>
            <Col lg={4} md={12}>
              <motion.div variants={itemVariants} className="feature-item">
                <div className="winning-edge-pill">THE WINNING EDGE</div>
                <p>Implementing high-tech training methodologies for peak performance.</p>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </motion.div>
  );
};

export default AboutPage;