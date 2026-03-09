import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import '../Styles/OurMinistry.css';

const Ministry = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      }, { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const ministryData = [
    { name: "Shri. K. Kailashanathan", role: "Lieutenant Governor", img: "/Assets/Images/Lieu_Gov.jpeg" },
    { name: "Shri. N. Rangasamy", role: "Honourable Chief Minister", img: "/Assets/Images/CM.png" },
    { name: "Shri. A. Namassivayam", role: "Honourable Minister for Sports & Youth Affairs", img: "/Assets/Images/Sport_Min.jpeg" },
    { name: "Shri. Sharat Chauhan", role: "I.A.S - Chief Secretary to Government", img: "/Assets/Images/CS.png" },
    { name: "Shri. Krishna Mohan Uppu", role: "I.A.S - Secretary Sports & Youth Affairs", img: "/Assets/Images/krishnamohanuppuias.jpg.jpeg" },
    { name: "Shri. T. Sudhakar", role: "Directorate of Sports & Youth Affairs", img: "/Assets/Images/Director.png" } 
  ];

  return (
    <section id="ministry" className="ministry-section" ref={sectionRef}>
      {/* --- VIDEO BACKGROUND --- */}
      <div className="ministry-video-wrapper">
        <video autoPlay muted loop playsInline className="ministry-video-element">
          <source src="/Assets/Videos/Ministry.mp4" type="video/mp4" />
        </video>
        <div className="ministry-video-overlay"></div>
      </div>

      <Container fluid className="px-lg-5 position-relative z-index-2">
        {/* HEADER */}
        <motion.div 
          className="d-flex align-items-center mb-5"
          initial={{ opacity: 0, x: -50 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="title-line-blue"></div>
          <span className="ministry-tag ms-3 fw-bold">OUR MINISTRY</span>
        </motion.div>

        {/* CARDS: lg={4} creates 3 columns per row (12 / 4 = 3) */}
        <Row className="g-4">
          {ministryData.map((person, index) => (
            <Col key={index} lg={4} md={6}>
              <motion.div 
                className="ministry-card-glass shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="ministry-img-container">
                  <img src={person.img} alt={person.name} className="ministry-img" />
                </div>
                <div className="ministry-info">
                  <h6 className="ministry-name mb-1">{person.name}</h6>
                  <p className="ministry-role mb-0">{person.role}</p>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Ministry;