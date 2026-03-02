import React from 'react';
import { motion } from 'framer-motion';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { IoLocationSharp, IoArrowForwardCircleOutline } from "react-icons/io5";
import './InfrastructureHub.css';

const InfrastructureHub = () => {
  const navigate = useNavigate();

  const regions = [
    { 
      id: 'puducherry', 
      name: 'Puducherry', 
      desc: 'The heart of athletic excellence with international-standard stadiums.', 
      image: '/Assets/Images/Puducherry_infra1.png', 
      path: '/puducherry' 
    },
    { 
      id: 'karaikal', 
      name: 'Karaikal', 
      desc: 'Regional sporting hubs and coastal athletic facilities.', 
      image: '/Assets/Images/Karaikal_Stadium.jpeg', 
      path: '/karaikal' 
    },
    { 
      id: 'mahe', 
      name: 'Mahe', 
      desc: 'High-performance training centers located on the west coast.', 
      image: '/Assets/Images/MaheInfra1.png', 
      path: '/infrastructure/mahe' 
    },
    /*{ 
      id: 'yanam', 
      name: 'Yanam', 
      desc: 'Developing sports infrastructure for the eastern enclave.', 
      image: '/Assets/Images/yanam_main.png', 
      path: '/infrastructure/yanam' 
    }*/
  ];

  return (
    <div className="infra-hub-page">
      <div className="hub-hero-section">
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center hub-header-content"
          >
            <Badge className="hub-label-badge mb-3">GOVERNMENT OF PUDUCHERRY</Badge>
            <h1 className="hub-title-main">SPORTS <span>INFRASTRUCTURE</span></h1>
            <p className="hub-description">Select a region to explore world-class venues and athletic facilities.</p>
          </motion.div>
        </Container>
      </div>

      <Container className="hub-grid-container py-5">
        <Row className="g-5">
          {regions.map((region, index) => (
            <Col lg={6} key={region.id}>
              <motion.div 
                className="region-card-pro"
                whileHover={{ y: -12 }}
                onClick={() => navigate(region.path)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="card-img-holder">
                  <img src={region.image} alt={region.name} />
                  <div className="card-gradient-overlay"></div>
                </div>
                
                <div className="card-text-body">
                  <div className="region-pill">
                    <IoLocationSharp /> {region.name} District
                  </div>
                  <h2 className="region-display-name">{region.name}</h2>
                  <p className="region-short-desc">{region.desc}</p>
                  <div className="region-action-btn">
                    EXPLORE FACILITIES <IoArrowForwardCircleOutline />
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

export default InfrastructureHub;