import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom'; 
import '../Styles/services.css';

const Services = () => {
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

  const servicesList = [
    {
      title: "AWARDS",
      desc: "Celebrating excellence: Explore the Hall of Fame and government recognition schemes for our talented athletes.",
      icon: "bi-trophy-fill",
      color: "#ffb300", // Matches your Gold theme
      iconBg: "linear-gradient(135deg, #1e4f94, #1a237e)", // Matches your Navy theme
      path: "/awards" 
    },
    {
      title: "COACHING CENTRE",
      desc: "Nurturing athletes with expert guidance, structured training, and top-notch facilities to reach their full potential.",
      icon: "bi-person-badge-fill",
      color: "#fff9c4",
      iconBg: "linear-gradient(135deg, #ffb74d, #fff176)",
      path: "/coaching" 
    },
    {
      title: "SCHOLARSHIP",
      desc: "Empowering future leaders through recognition of academic excellence and commitment to athletic growth.",
      icon: "bi-mortarboard-fill",
      color: "#ffcdd2",
      iconBg: "linear-gradient(135deg, #ef5350, #ff8a65)",
      path: "/scholarship"
    }
  ];

  return (
    <section 
      id="services" 
      className="services-section overflow-hidden py-5" 
      ref={sectionRef}
      style={{
        backgroundImage: `linear-gradient(var(--services-overlay, rgba(255,255,255,0.85)), var(--services-overlay, rgba(255,255,255,0.85))), url('/Assets/Images/Servicesbg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center', 
        backgroundRepeat: 'no-repeat', 
        backgroundColor: 'var(--site-bg, #fff)', 
        backgroundAttachment: 'fixed' 
      }}
    >
      <Container fluid className="px-lg-5">
        <div className={`reveal-left ${isVisible ? 'active' : ''}`}>
          <div className="d-flex align-items-center mb-4">
            <div className="title-line-blue"></div>
            <span className="section-tag ms-3 fw-bold">SERVICES</span>
          </div>

          <h1 className="display-5 fw-bold mb-5 services-main-title">
            Comprehensive <span className="text-gradient">programs & services</span> <br />
            for youth athletic development
          </h1>
        </div>

        <Row className="g-5 align-items-center">
          <Col lg={6} className={`reveal-left ${isVisible ? 'active' : ''}`}>
            <div className="services-image-container">
              <img src="/Assets/Images/FitIndiaCycle6.jpeg" alt="Athletic Development" className="img-fluid rounded-4 shadow-lg" />
            </div>
          </Col>

          <Col lg={6} className={`reveal-right ${isVisible ? 'active' : ''}`}>
            <div className="services-stack">
              {servicesList.map((service, index) => (
                <div 
                  key={index} 
                  className="service-glass-card mb-4"
                  onClick={() => navigate(service.path)}
                  style={{ cursor: 'pointer', transition: 'transform 0.3s ease' }}
                >
                  <div className="service-card-inner d-flex align-items-center p-4">
                    <div className="service-icon-box me-4 shadow-sm" style={{ background: service.iconBg }}>
                      <i className={`bi ${service.icon} text-white fs-2`}></i>
                    </div>
                    
                    <div className="service-text flex-grow-1">
                      <div className="d-flex justify-content-between align-items-start">
                        <h4 className="fw-bold service-title">{service.title}</h4>
                        <Button 
                          className="btn-learn-more-small" 
                          onClick={(e) => {
                            e.stopPropagation(); // Prevents double-triggering since parent is clickable
                            navigate(service.path);
                          }}
                        >
                          Explore
                        </Button>
                      </div>
                      <p className="service-desc mt-2 mb-0">{service.desc}</p>
                    </div>

                    <div className="service-decor-circle" style={{ backgroundColor: service.color }}></div>
                  </div>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Services;