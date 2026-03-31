import React from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { IoArrowForwardCircleOutline, IoMedalSharp } from "react-icons/io5";
import './AwardHub.css';

const AwardHub = () => {
  const navigate = useNavigate();

  // Reduced to 2 categories as requested
  const awardCategories = [
    { 
      id: 'international', 
      name: 'Khelo India Beach Games ', 
      desc: 'Recognizing athletes who represented India and won medals on the National Stage.', 
      image: '/Assets/Images/award2.png', 
      path: '/awards/khelo-india-2026', // Updated path to redirect to your report page
      count: '15+ Winners'
    },
    // { 
    //     id: 'national', 
    //     name: 'Cash Awards', 
    //     desc: 'Celebrating meritorious sports persons with Government Cash Award Incentives.', 
    //     image: '/Assets/Images/Cash4.png', 
    //     path: '/awards/cash-incentives', // Update this path
    //     count: '120+ Winners'
    //     }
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
            <Badge className="hub-label-badge mb-3 shadow-sm">HONOURING EXCELLENCE</Badge>
            <h1 className="hub-title-main">AWARDS & <span>ACHIEVEMENTS</span></h1>
            <p className="hub-description text-white-50">Celebrating the spirit of sportsmanship and the victories of Puducherry’s finest athletes.</p>
          </motion.div>
        </Container>
      </div>

      <Container className="hub-grid-container py-5">
        <Row className="g-5 justify-content-center">
          {awardCategories.map((category, index) => (
            <Col lg={5} md={6} key={category.id}> {/* Changed to lg={5} for better spacing of 2 cards */}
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
                    <IoMedalSharp /> {category.count}
                  </div>
                  <h2 className="region-display-name">{category.name}</h2>
                  <p className="region-short-desc">{category.desc}</p>
                  <div className="region-action-btn">
                    EXPLORE <IoArrowForwardCircleOutline />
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

export default AwardHub;