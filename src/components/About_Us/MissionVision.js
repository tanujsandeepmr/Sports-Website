import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { IoEyeOutline, IoRocketOutline, IoEarthOutline, IoTrophyOutline } from "react-icons/io5";
import './MissionVision.css';

const MissionVision = () => {
  return (
    <div className="mission-vision-wrapper">
      {/* Cinematic Hero Header */}
      <section className="mv-hero">
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Badge className="mv-badge mb-3">AMBITION & OUTLOOK</Badge>
            <h1 className="mv-main-title">OUR <span>PURPOSE</span></h1>
            <p className="mv-subtitle">Building the future of Puducherry through sports excellence.</p>
          </motion.div>
        </Container>
      </section>

      <Container className="py-5 my-lg-5">
        <Row className="g-0 mv-dual-container">
          
          {/* --- VISION SECTION --- */}
          <Col lg={6} className="mv-box vision-border">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mv-content-card"
            >
              <div className="mv-icon-circle">
                <IoEyeOutline />
              </div>
              <h2 className="mv-title">Our Vision</h2>
              <div className="mv-quote">
                “Reach, Engage and empower youth of Puducherry to facilitate the all round development of the society, our nation and the world we live in”
              </div>
              <div className="mv-keywords">
                <span><IoEarthOutline /> GLOBAL IMPACT</span>
                <span><IoRocketOutline /> YOUTH EMPOWERMENT</span>
              </div>
            </motion.div>
          </Col>

          {/* --- MISSION SECTION --- */}
          <Col lg={6} className="mv-box">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mv-content-card"
            >
              <div className="mv-icon-circle mission-gold">
                <IoTrophyOutline />
              </div>
              <h2 className="mv-title">Our Mission</h2>
              <div className="mv-quote">
                “Creating a holistic and sustaining sports ecosystem for nurturing sports persons and transforming them in to Athletes of International repute”
              </div>
              <div className="mv-keywords">
                <span><IoTrophyOutline /> HOLISTIC ECOSYSTEM</span>
                <span><IoRocketOutline /> INTERNATIONAL REPUTE</span>
              </div>
            </motion.div>
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default MissionVision;