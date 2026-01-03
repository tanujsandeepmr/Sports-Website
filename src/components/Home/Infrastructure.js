import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import infra1 from './Images/Infrapic1.jpeg'; 
import infra2 from './Images/Infrapic2.jpg'; 
import infra3 from './Images/Infrapic3.avif'; 
import infra4 from './Images/Infrapic4.png'; 
import '../Styles/Infrastructure.css';

const Infrastructure = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 } // Animation triggers when 10% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="infra-section overflow-hidden" id="infrastructure" ref={sectionRef}>
      <Container fluid className="px-lg-5">
        
        {/* HEADER BAR - Slides in from LEFT */}
        <div className={`d-flex justify-content-between align-items-center mb-5 reveal-left ${isVisible ? 'active' : ''}`}>
          <div className="d-flex align-items-center">
            <div className="title-line-blue"></div>
            <span className="section-tag ms-3 fw-bold">INFRASTRUCTURE</span>
          </div>
          <Button className="btn-view-all">VIEW ALL</Button>
        </div>

        {/* MASONRY GRID - Slides in from RIGHT */}
        <Row className={`g-4 reveal-right ${isVisible ? 'active' : ''}`}>
          {/* Large Left Image (Indira Gandhi Stadium) */}
          <Col lg={6} md={12}>
            <div className="infra-card large-card">
              <img src={infra1} alt="Indira Gandhi Stadium" className="infra-img" />
              <div className="infra-overlay">
                <h4 className="fw-bold mb-1">Indira Gandhi Stadium</h4>
                <p className="small mb-0 opacity-75">Oupplam, Puducherry</p>
              </div>
            </div>
          </Col>

          {/* Right Side Grid cluster */}
          <Col lg={6} md={12}>
            <Row className="g-4">
              {/* Rajiv Gandhi Indoor */}
              <Col xs={6}>
                <div className="infra-card sub-card">
                  <img src={infra2} alt="Rajiv Gandhi Indoor Stadium" className="infra-img" />
                  <div className="infra-overlay">
                    <h5 className="fw-bold mb-1">Rajiv Gandhi Indoor Stadium</h5>
                    <p className="small mb-0 opacity-75">Oupplam, Puducherry</p>
                  </div>
                </div>
              </Col>
              
              {/* Dr. YSR Stadium */}
              <Col xs={6}>
                <div className="infra-card sub-card">
                  <img src={infra3} alt="Dr. YSR Stadium" className="infra-img" />
                  <div className="infra-overlay">
                    <h5 className="fw-bold mb-1">Dr. YSR Stadium</h5>
                    <p className="small mb-0 opacity-75">Yanam</p>
                  </div>
                </div>
              </Col>

              {/* Roller Skating Rink */}
              <Col xs={12}>
                <div className="infra-card wide-card">
                  <img src={infra4} alt="Roller Skating Rink" className="infra-img" />
                  <div className="infra-overlay">
                    <h5 className="fw-bold mb-1">Roller Skating Rink</h5>
                    <p className="small mb-0 opacity-75">Puducherry</p>
                  </div>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Infrastructure;