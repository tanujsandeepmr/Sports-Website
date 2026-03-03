import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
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
    { name: "Shri. N. Rangasamy", role: "Honourable Chief Minister", img: "/Assets/Images/CM.avif" },
    { name: "Shri. A. Namassivayam", role: "Honourable Minister for Sports & Youth Affairs", img: "/Assets/Images/Sport_Min.jpeg" },
    { name: "Shri. T. Sudhakar", role: "Directorate of Sports & Youth Affairs", img: "/Assets/Images/Director.png" } 
  ];

  return (
    <section id="ministry" className="ministry-section" ref={sectionRef}>
      {/* --- CINEMATIC NATURAL VIDEO BACKGROUND --- */}
      <div className="ministry-video-wrapper">
        <video autoPlay muted loop playsInline className="ministry-video-element">
          <source src="/Assets/Videos/Ministry.mp4" type="video/mp4" />
        </video>
        {/* Neutral overlay to reduce distraction without changing video colors */}
        <div className="ministry-video-overlay"></div>
      </div>

      <Container fluid className="px-lg-5 position-relative z-index-2">
        {/* HEADER */}
        <div className={`d-flex align-items-center mb-5 reveal-left ${isVisible ? 'active' : ''}`}>
          <div className="title-line-blue"></div>
          <span className="ministry-tag ms-3 fw-bold">OUR MINISTRY</span>
        </div>

        {/* CARDS */}
        <Row className={`g-4 reveal-right ${isVisible ? 'active' : ''}`}>
          {ministryData.map((person, index) => (
            <Col key={index} lg={3} md={6}>
              <div className="ministry-card-glass shadow-lg">
                <div className="ministry-img-container">
                  <img src={person.img} alt={person.name} className="ministry-img" />
                </div>
                <div className="ministry-info">
                  <h6 className="ministry-name mb-1">{person.name}</h6>
                  <p className="ministry-role mb-0">{person.role}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Ministry;