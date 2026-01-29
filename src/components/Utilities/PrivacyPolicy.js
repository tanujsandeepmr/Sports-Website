import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="privacy-section d-flex align-items-center"
      style={{ 
        height: '90vh', 
        overflow: 'hidden',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/Assets/Images/AccessibilityStatementBG.webp')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 5%', 
        backgroundAttachment: 'fixed', 
        backgroundRepeat: 'no-repeat'
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col lg={10} xl={9}>
            {/* White Tint Glass Container */}
            <div 
              className="p-4 p-md-5 rounded-4 shadow-lg" 
              style={{ 
                background: 'rgba(255, 255, 255, 0.12)', 
                backdropFilter: 'blur(20px) saturate(180%)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: '#222' 
              }}
            >
              {/* Header */}
              <div className="mb-4 border-bottom pb-3" style={{ borderColor: 'rgba(255, 179, 0, 0.3)' }}>
                <h1 className="fw-bold mb-1" style={{ color: '#ffb300', letterSpacing: '-0.5px' }}>
                  Privacy Policy
                </h1>
                <p className="mb-0 small text-uppercase fw-bold" style={{ letterSpacing: '2px', color: '#1a237e' }}>
                  Directorate of Sports and Youth Affairs
                </p>
              </div>

              {/* Policy Content with Scrollable Area for longer text */}
              <div 
                className="policy-content custom-scrollbar" 
                style={{ fontSize: '0.95rem', lineHeight: '1.6', maxHeight: '50vh', overflowY: 'auto', paddingRight: '10px' }}
              >
                <p className="mb-4">
                  As a general rule, this website does not collect Personal Information about you when you visit the site. You can generally visit the site without revealing Personal Information, unless you choose to provide such information.
                </p>

                <h6 className="fw-bold" style={{ color: '#1a237e' }}>Site Visit Data:</h6>
                <p className="mb-2">This website records your visit and logs the following information for statistical purposes:</p>
                <ul className="mb-4 ps-3" style={{ borderLeft: '2px solid #ffb300' }}>
                  <li>Server address and top-level domain (e.g. .gov, .com, .in, etc.)</li>
                  <li>Type of browser used and date/time of access</li>
                  <li>Pages accessed and documents downloaded</li>
                  <li>The previous Internet address from which you linked directly to this site</li>
                </ul>

                <Row className="mb-4">
                  <Col md={6}>
                    <h6 className="fw-bold" style={{ color: '#1a237e' }}>Cookies:</h6>
                    <p className="small mb-0">This site does not use cookies for tracking or storing software code on your browser.</p>
                  </Col>
                  <Col md={6}>
                    <h6 className="fw-bold" style={{ color: '#1a237e' }}>Email Management:</h6>
                    <p className="small mb-0">Your email is only recorded if you send a message. It will not be added to mailing lists or disclosed without consent.</p>
                  </Col>
                </Row>

                <div className="p-3 rounded-3" style={{ background: 'rgba(26, 35, 126, 0.05)', borderLeft: '4px solid #1a237e' }}>
                  <h6 className="fw-bold mb-1" style={{ color: '#1a237e' }}>Note on Personal Information:</h6>
                  <p className="small mb-0 italic">
                    "Personal Information" refers to any information from which your identity is apparent or can be reasonably ascertained.
                  </p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default PrivacyPolicy;