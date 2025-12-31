import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
// Ensure these paths match your actual folder structure
import about1 from '../Images/About_Us_Pic1.webp'; 
import about2 from '../Images/About_Us_Pic2.jpeg';
import about3 from '../Images/About_Us_Pic3.jpeg';

const AboutUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 } // Animation triggers when 20% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about"className="about-section overflow-hidden" ref={sectionRef}>
      <Container fluid className="px-lg-5">
        <Row className="align-items-center g-5">
          
          {/* LEFT CONTENT - Slides in from Left */}
          <Col lg={6} className={`reveal-left ${isVisible ? 'active' : ''}`}>
            <div className="about-content">
              {/* Header styled exactly like Our Ministry */}
              <div className="d-flex align-items-center mb-3">
                <div className="title-line-blue"></div>
                <span className="about-tag ms-3 fw-bold">ABOUT US</span>
              </div>
              
              <h1 className="display-4 fw-bold mb-4 about-title">
                Dedicated to <br />
                <span className="text-gradient">Sports Excellence</span>
              </h1>
              
              <p className="about-description mb-5">
                An autonomous body for the development of sports activities 
                among the youth – Chairman (Education Minister) Fully funded by 
                the Government. Sports Council recognizes the State Sports 
                Associations, organizing state level championship in collaboration 
                with sports associations. Funding for National and Zonal 
                Championships participants. Cash awards to winners of 
                International and National Level sports events.
              </p>
              
              <button className="btn-know-more">
                Know More
              </button>
            </div>
          </Col>

          {/* RIGHT IMAGE GRID - Slides in from Right */}
          <Col lg={6} className={`reveal-right ${isVisible ? 'active' : ''}`}>
            <div className="image-grid">
              <Row className="g-4">
                <Col xs={12}>
                  <img 
                    src={about1} 
                    alt="Sports Group" 
                    className="img-fluid main-about-img shadow" 
                  />
                </Col>
                <Col xs={6}>
                  <img 
                    src={about2} 
                    alt="Volleyball" 
                    className="img-fluid sub-about-img shadow" 
                  />
                </Col>
                <Col xs={6}>
                  <img 
                    src={about3} 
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