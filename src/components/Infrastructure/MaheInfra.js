import React from 'react';
import { motion } from 'framer-motion';
import { Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './MaheInfra.css'; // Reusing the established card CSS

const MaheInfra = () => {
  const navigate = useNavigate();

  const cards = [
    { 
      id: 1, 
      src: '/Assets/Images/MaheInfra1.png', 
      title: 'Mahe Sports Complex', 
      tag: 'STADIUM', 
      path: '/infrastructure/mahe/sports-complex' 
    },
   /* { 
      id: 2, 
      src: '/Assets/Images/Mahe_Football.jpg', 
      title: 'Mahe Football Ground', 
      tag: 'FIELD', 
      path: '/infrastructure/mahe/football-ground' 
    },*/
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
            MAHE SPORTS PORTFOLIO
          </motion.h6>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="pro-title"
          >
            Mahe <span>Infrastructure</span>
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
              <motion.div className="pro-flashcard" whileHover={{ scale: 1.02, rotateY: 5, rotateX: 5 }}>
                <div className="card-image-section">
                  <img src={card.src} alt={card.title} />
                  <div className="card-badge">{card.tag}</div>
                </div>
                <div className="card-info-section">
                  <div className="card-meta">MAHE DISTRICT FACILITY</div>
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

export default MaheInfra;