import React from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { IoArrowForwardCircleOutline, IoCalendarClearSharp } from "react-icons/io5";
import './EventsHub.css';

const EventsHub = () => {
  const navigate = useNavigate();

  const eventCategories = [
    { 
      id: 'khelo-puducherry', 
      name: 'Khelo Puducherry Mahatsav', 
      desc: 'National Sports Day 2025: A week-long celebration featuring 14+ mega sporting events across the UT.', 
      image: '/Assets/Images/kheloimg.png', 
      path: '/events', // Redirects to your interactive EventsPage.js
      count: '14 Mega Events'
    },
    // { 
    //     id: 'synthetic-track', 
    //     name: 'Inauguration by Prime Minister', 
    //     desc: 'The official unveiling of the world-class synthetic athletic track for professional training by Hon’ble PM Shri. Narendra Modi.', 
    //     image: '/Assets/Images/track-3.png', 
    //     path: '/events/synthetic-track-inauguration', // This must match your App.js route
    //     count: 'New Facility'
    // }
  ];

  return (
    <div className="award-hub-page">
      <div className="hub-hero-section">
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center hub-header-content"
          >
            <Badge className="hub-label-badge mb-3 shadow-sm">EVENT PORTFOLIO</Badge>
            <h1 className="hub-title-main">LATEST <span>EVENTS</span></h1>
            <p className="hub-description text-white-50">Capturing moments of glory, infrastructure milestones, and sporting celebrations in Puducherry.</p>
          </motion.div>
        </Container>
      </div>

      <Container className="hub-grid-container py-5">
        <Row className="g-5 justify-content-center">
          {eventCategories.map((category, index) => (
            <Col lg={5} md={6} key={category.id}>
              <motion.div 
                className="region-card-pro award-card"
                whileHover={{ y: -12 }}
                onClick={() => navigate(category.path)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                style={{ cursor: 'pointer' }}
              >
                <div className="card-img-holder">
                  <img src={category.image} alt={category.name} />
                  <div className="card-gradient-overlay"></div>
                </div>
                
                <div className="card-text-body">
                  <div className="region-pill award-pill">
                    <IoCalendarClearSharp /> {category.count}
                  </div>
                  <h2 className="region-display-name">{category.name}</h2>
                  <p className="region-short-desc">{category.desc}</p>
                  <div className="region-action-btn">
                    VIEW REPORT <IoArrowForwardCircleOutline />
                  </div>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default EventsHub;