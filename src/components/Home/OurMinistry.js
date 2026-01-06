import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

// 1. IMPORTS REMOVED: Deleting the relative imports that cause errors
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
    // 2. UPDATED PATHS: Pointing directly to the Assets folder in public
    { name: "Shri. K. Kailashanathan", role: "Lieutenant Governor", img: "/Assets/Images/Lieu_Gov.jpeg" },
    { name: "Shri. N. Rangasamy", role: "Honorable Chief Minister", img: "/Assets/Images/CM.avif" },
    { name: "Shri. A. Namassivayam", role: "Honorable Minister for Sports & Youth Affairs", img: "/Assets/Images/Sport_Min.jpeg" },
    { name: "Shri. T. Sudhakar", role: "Directorate of Sports & Youth Affairs", img: "/Assets/Images/Director.png" } 
  ];

  return (
    <section id="ministry" className="ministry-section overflow-hidden" ref={sectionRef}>
      <Container fluid className="px-lg-5">
        
        {/* HEADER - Slides in from LEFT */}
        <div className={`d-flex align-items-center mb-5 reveal-left ${isVisible ? 'active' : ''}`}>
          <div className="title-line-blue"></div>
          <span className="ministry-tag ms-3 fw-bold">OUR MINISTRY</span>
        </div>

        {/* CARDS - Slide in from RIGHT */}
        <Row className={`g-4 reveal-right ${isVisible ? 'active' : ''}`}>
          {ministryData.map((person, index) => (
            <Col key={index} lg={3} md={6}>
              <div className="ministry-card shadow-sm">
                <div className="ministry-img-container">
                  {person.img ? (
                    <img src={person.img} alt={person.name} className="ministry-img" />
                  ) : (
                    <div className="ministry-img-placeholder d-flex align-items-center justify-content-center bg-secondary bg-opacity-10">
                      <i className="bi bi-person-bounding-box text-secondary display-4"></i>
                    </div>
                  )}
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