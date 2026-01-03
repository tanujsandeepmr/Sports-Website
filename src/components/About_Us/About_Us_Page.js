import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion'; // Import motion
import './About_Us_Page.css'; 

const AboutPage = () => {
  // Define the transition variants
  const pageVariants = {
    initial: { opacity: 0, x: -40 }, // Starts slightly to the left
    animate: { opacity: 1, x: 0 },   // Slides into position
    exit: { opacity: 0, x: 40 }      // Slides out to the right
  };

  return (
    <motion.div 
      className="about-page-wrapper"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Container>
        <Row className="mb-4">
          <Col md={10} lg={8}>
            <h1 className="about-heading-minimal">About Us</h1>
            
            <div className="about-text-minimal">
              <p className="about-lead">
                The Directorate of Sports and Youth Affairs, Puducherry, is dedicated 
                to fostering sports excellence and youth development across the region.
              </p>
              <p>
                We strive to create a world-class environment for athletes, providing 
                modern infrastructure, financial support, and specialized training 
                programs to help our youth achieve glory at the National and 
                International levels.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default AboutPage;