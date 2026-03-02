import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import '../Styles/Infrastructure.css';

const Infrastructure = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // Centralized navigation handler to the common Infrastructure page
  const goToInfraHub = () => {
    navigate('/infrastructure');
  };

  return (
    <section className="infra-section overflow-hidden" id="infrastructure" ref={sectionRef}>
      <Container fluid className="px-lg-5">
        <div className={`d-flex justify-content-between align-items-center mb-5 reveal-left ${isVisible ? 'active' : ''}`}>
          <div className="d-flex align-items-center">
            <div className="title-line-blue"></div>
            <span className="section-tag ms-3 fw-bold">INFRASTRUCTURE</span>
          </div>
          {/* View All button now navigates to the Common Hub */}
          <Button className="btn-view-all" onClick={goToInfraHub}>VIEW ALL</Button>
        </div>

        <Row className={`g-4 reveal-right ${isVisible ? 'active' : ''}`}>
          {/* Card 1: Large Card */}
          <Col lg={6} md={12}>
            <div className="infra-card large-card" onClick={goToInfraHub} style={{ cursor: 'pointer' }}>
              <img src="/Assets/Images/Infrapic1.jpeg" alt="Indira Gandhi Stadium" className="infra-img" />
              <div className="infra-overlay">
                <h4 className="fw-bold mb-1">Indira Gandhi Stadium</h4>
                <p className="small mb-0 opacity-75">Oupplam, Puducherry</p>
              </div>
            </div>
          </Col>

          <Col lg={6} md={12}>
            <Row className="g-4">
              {/* Card 2: Sub Card */}
              <Col xs={6}>
                <div className="infra-card sub-card" onClick={goToInfraHub} style={{ cursor: 'pointer' }}>
                  <img src="/Assets/Images/Infrapic2.jpg" alt="Rajiv Gandhi Indoor Stadium" className="infra-img" />
                  <div className="infra-overlay">
                    <h5 className="fw-bold mb-1">Rajiv Gandhi Indoor Stadium</h5>
                  </div>
                </div>
              </Col>
              
              {/* Card 3: Sub Card */}
              <Col xs={6}>
                <div className="infra-card sub-card" onClick={goToInfraHub} style={{ cursor: 'pointer' }}>
                  <img src="/Assets/Images/Infrapic3.avif" alt="Dr. YSR Stadium" className="infra-img" />
                  <div className="infra-overlay">
                    <h5 className="fw-bold mb-1">Dr. YSR Stadium</h5>
                  </div>
                </div>
              </Col>

              {/* Card 4: Wide Card */}
              <Col xs={12}>
                <div className="infra-card wide-card" onClick={goToInfraHub} style={{ cursor: 'pointer' }}>
                  <img src="/Assets/Images/Infrapic4.png" alt="Roller Skating Rink" className="infra-img" />
                  <div className="infra-overlay">
                    <h5 className="fw-bold mb-1">Roller Skating Rink</h5>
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