import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

import '../Styles/AboutUs.css';

const AboutUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { 
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px" 
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about-section overflow-hidden" ref={sectionRef}>
      <Container fluid className="px-lg-5">
        <Row className="align-items-center g-5">
          
          {/* LEFT CONTENT */}
          <Col lg={6} className={`reveal-left ${isVisible ? 'active' : ''}`}>
            <div className="about-content">
              <div className="d-flex align-items-center mb-3">
                <div className="title-line-blue"></div>
                <span className="about-tag ms-3 fw-bold">ABOUT US</span>
              </div>
              
              <h1 className="display-4 fw-bold mb-4 about-title">
                Dedicated to <br />
                <span className="text-gradient">Sports Excellence</span>
              </h1>
              
              <p className="about-description mb-5">
                Dedicated to sports excellence, we strive to promote a strong sporting culture by nurturing talent and encouraging active participation among youth. Our mission is to develop skilled athletes by providing quality training, modern infrastructure, and equal opportunities for growth. We aim to inspire discipline, teamwork, and determination through sports at every level. By continuously supporting innovation and development in sports activities, we work towards raising the overall standards of performance. Through these efforts, we empower the next generation to achieve excellence and represent their community with pride. 🏆

              </p>
              
              <button 
                className="btn-know-more"
                onClick={() => navigate('/about')}
              >
                Know More
              </button>
            </div>
          </Col>

          {/* RIGHT IMAGE GRID */}
          <Col lg={6} className={`reveal-right ${isVisible ? 'active' : ''}`}>
            <div className="image-grid">
              <Row className="g-4">
                <Col xs={12}>
                  <img 
                    src="/Assets/Images/Volleyball1.jpeg" 
                    alt="Sports Group" 
                    className="img-fluid main-about-img1 shadow" 
                  />
                </Col>
                <Col xs={6}>
                  <img 
                    src="/Assets/Images/Badminton16.jpeg" 
                    alt="Volleyball" 
                    className="img-fluid sub-about-img shadow" 
                  />
                </Col>
                <Col xs={6}>
                  <img 
                    src="/Assets/Images/Default image.png" 
                    alt="Badminton" 
                    className="img-fluid sub-about-img shadow" 
                  />
                </Col>
              </Row>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default AboutUs;