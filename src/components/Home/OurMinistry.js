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

  // Split data into two categories
  const ministryLeadership = [
    { name: "Shri. K. Kailashanathan", role: "Hon'ble Lieutenant Governor", img: "/Assets/Images/LG.jpeg" },
    { name: "Shri. N. Rangasamy", role: "Hon'ble Chief Minister", img: "/Assets/Images/Default image.png" },
    { name: "Shri. A. Namassivayam", role: "Hon'ble Minister for Sports & Youth Affairs", img: "/Assets/Images/Default image.png" }
  ];

  const administrativeLeadership = [
    { name: "Shri. Sharat Chauhan I.A.S", role: "Chief Secretary to Government", img: "/Assets/Images/CS1.png" },
    { name: "Shri. Krishna Mohan Uppu I.A.S", role: "Development Commisioner-Cum-Secretary (Sports & Youth Affairs) ", img: "/Assets/Images/krishnamohanuppuias.jpg.jpeg" },
    { name: "Shri. T. Sudhakar", role: "Director of Sports & Youth Affairs", img: "/Assets/Images/Director1.png" } 
  ];

  // Helper component for Header to keep code DRY (Don't Repeat Yourself)
  const SectionHeader = ({ title }) => (
    <motion.div 
      className="d-flex align-items-center mb-5 mt-5"
      initial={{ opacity: 0, x: -50 }}
      animate={isVisible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <div className="title-line-blue"></div>
      <span className="ministry-tag ms-3 fw-bold">{title}</span>
    </motion.div>
  );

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
        
        {/* --- OUR MINISTRY SECTION --- */}
        <SectionHeader title="OUR MINISTRY" />
        <Row className="g-4">
          {ministryLeadership.map((person, index) => (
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

        {/* --- OUR ADMINISTRATION SECTION --- */}
        <SectionHeader title="OUR ADMINISTRATION" />
        <Row className="g-4">
          {administrativeLeadership.map((person, index) => (
            <Col key={index} lg={4} md={6}>
              <motion.div 
                className="ministry-card-glass shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }} // Extra delay for the second group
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