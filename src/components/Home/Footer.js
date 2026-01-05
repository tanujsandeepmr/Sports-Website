import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import logo1 from './Images/makeinindia.jpeg';
import logo2 from './Images/india.gov.in.png';
import logo3 from './Images/NIC.png';
import logo4 from './Images/minisofelec.jpeg';
import logo5 from './Images/G2O.png';
import govtLogo from './Images/PY-Logo.png';
import '../Styles/Footer.css';

const Footer = () => {
  // Define the floating background shapes with higher visibility and variety
  const floatingShapes = [
    { icon: 'bi-trophy', size: '180px', top: '5%', left: '2%', duration: 20 },
    { icon: 'bi-award', size: '140px', top: '35%', left: '82%', duration: 25 },
    { icon: 'bi-bicycle', size: '120px', top: '55%', left: '10%', duration: 22 },
    { icon: 'bi-dribbble', size: '100px', top: '15%', left: '65%', duration: 18 },
    { icon: 'bi-patch-check-fill', size: '90px', top: '65%', left: '75%', duration: 24 }, // Added: Patch/Medal icon
    { icon: 'bi-megaphone', size: '110px', top: '45%', left: '45%', duration: 19 },      // Added: Megaphone icon
  ];

  return (
    <footer className="main-footer">
      {/* --- PARTNER LOGOS BAR --- */}
      <div className="logo-strip py-5 bg-white">
        <Container>
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-4">
            <img src={logo1} alt="Make In India" className="partner-logo" />
            <img src={logo2} alt="India.gov.in" className="partner-logo" />
            <img src={logo3} alt="NIC" className="partner-logo" />
            <img src={logo4} alt="Ministry of Electronics" className="partner-logo" />
            <img src={logo5} alt="G20" className="partner-logo" />
          </div>
        </Container>
      </div>

      {/* --- BLUE FOOTER CONTENT --- */}
      <div className="footer-content text-white pt-5 pb-0 position-relative overflow-hidden" style={{ minHeight: '450px' }}>
        
        {/* --- UNIQUE FLOATING BACKGROUND SHAPES --- */}
        <div className="footer-floating-decorations">
          {floatingShapes.map((shape, index) => (
            <motion.i
              key={index}
              className={`bi ${shape.icon} floating-element`}
              animate={{
                y: [0, -40, 0],
                rotate: [0, 15, -15, 0],
                // Boosted opacity: Pulsing between 30% and 50% for clear visibility
                opacity: [0.3, 0.5, 0.3] 
              }}
              transition={{
                duration: shape.duration,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                position: 'absolute',
                fontSize: shape.size,
                top: shape.top,
                left: shape.left,
                display: 'inline-block',
                lineHeight: 1,
                zIndex: 1,
                filter: 'blur(1px)' // Maintains the "depth" feel while being visible
              }}
            />
          ))}
        </div>

        <Container fluid className="px-lg-5 position-relative" style={{ zIndex: 5 }}>
          <Row className="g-5">
            {/* Left Section: Contact Info */}
            <Col lg={5}>
              <div className="d-flex align-items-center mb-4">
                <img src={govtLogo} alt="Govt Logo" className="footer-govt-logo me-3" />
                <div>
                  <h5 className="mb-0 fw-bold">Directorate of Sports and Youth Affairs</h5>
                  <p className="mb-0">Puducherry</p>
                </div>
              </div>
              
              <div className="contact-info small opacity-90">
                <p className="mb-3">For any query regarding this website, please contact the Web Information Manager: P.T. Rudra Goud, Director of School Education.</p>
                <p className="mb-1"><i className="bi bi-telephone-fill me-2"></i> Phone: 0413-2207202</p>
                <p className="mb-4"><i className="bi bi-envelope-fill me-2"></i> Email: dse-edn@py.gov.in</p>
              </div>

              <div className="visitor-badge py-2 px-4 rounded-pill d-inline-block shadow-sm">
                Visitors: 2859
              </div>
            </Col>

            {/* Middle Section: Links Column 1 */}
            <Col lg={3} md={6}>
              <ul className="footer-links list-unstyled ps-lg-5">
                <li className="mb-3"><a href="#sitemap">SiteMap</a></li>
                <li className="mb-3"><a href="#faq">FAQ</a></li>
                <li className="mb-3"><a href="#contact">Contact Us</a></li>
                <li className="mb-3"><a href="#feedback">Feedback</a></li>
                <li><a href="#policy">Website Policy</a></li>
              </ul>
            </Col>

            {/* Right Section: Links Column 2 */}
            <Col lg={4} md={6}>
              <ul className="footer-links list-unstyled">
                <li className="mb-3"><a href="#program">School Immunization Programme</a></li>
                <li className="mb-3"><a href="#achievements">Monthly Achievements</a></li>
                <li className="mb-3"><a href="#reader">Screen Reader Access</a></li>
                <li><a href="#disclaimer">Disclaimer</a></li>
              </ul>
            </Col>
          </Row>

          <hr className="mt-5 mb-4 opacity-25" />

          {/* Copyright Section */}
          <div className="text-center small opacity-75 pb-4 mb-0">
            © Designed by SV (Prototype)
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;