import React from 'react';
import { motion } from 'framer-motion';
import { Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom'; 
import './PuducherryInfra.css';

const PuducherryInfra = () => {
  const navigate = useNavigate(); 

  const cards = [
  { id: 1, src: '/Assets/Images/atal.png', title: 'Atal Bihari Vajpayee Indoor Stadium', tag: 'STADIUM', path: '/infrastructure/puducherry/atal-bihari-stadium' },
  { id: 2, src: '/Assets/Images/skate.png', title: 'Puducherry Skating Arena', tag: 'FIELD', path: '/infrastructure/puducherry/skating-arena' },
  { id: 3, src: '/Assets/Images/Puducherry_infra3.png', title: 'Thavalakuppam Multi Purpose Sports Facility', tag: 'GROUND', path: '/infrastructure/puducherry/thavalakuppam-stadium' },
  { id: 4, src: '/Assets/Images/Indira.png', title: 'Indira Gandhi Sports Complex', tag: 'STADIUM', path: '/infrastructure/puducherry/indira-gandhi-stadium' },
  { id: 5, src: '/Assets/Images/Rajiv.png', title: 'Rajiv Gandhi Indoor Stadium', tag: 'INDOOR', path: '/infrastructure/puducherry/rajiv-gandhi-stadium' },
  { id: 6, src: '/Assets/Images/Bahour.png', title: 'AAI CSR Mini Multi Purpose Sports Facility Bahour', tag: 'STADIUM', path: '/infrastructure/puducherry/aai-csr-mini-stadium-bahour' },
    //{ id: 6, src: 'https://images.unsplash.com/photo-1519861531473-9200262188bf', title: 'Basketball Arena', tag: 'COURTS' },
  ];

  return (
    <div className="infra-pro-page">
      <div className="pro-bg-overlay"></div>
      <Container>
        <header className="pro-header text-center">
          <motion.h6 
            initial={{ opacity: 0, letterSpacing: "0px" }}
            animate={{ opacity: 1, letterSpacing: "4px" }}
            className="pro-label"
          >
            PUDUCHERRY SPORTS PORTFOLIO
          </motion.h6>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="pro-title"
          >
            PUDUCHERRY  <span>Infrastructure</span>
          </motion.h1>
        </header>

        <div className="pro-card-grid">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              className="pro-card-wrapper"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(card.path)}
            >
              <motion.div 
                className="pro-flashcard"
                whileHover={{ scale: 1.02, rotateY: 5, rotateX: 5 }}
              >
                <div className="card-image-section">
                  <img src={card.src} alt={card.title} />
                  <div className="card-badge">{card.tag}</div>
                </div>
                
                <div className="card-info-section">
                  <div className="card-meta">PUDUCHERRY FACILITY</div>
                  <h3 className="card-main-title">{card.title}</h3>
                  <div className="card-footer">
                    <div className="footer-line"></div>
                    <i className="bi bi-arrow-up-right-circle-fill"></i>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default PuducherryInfra;