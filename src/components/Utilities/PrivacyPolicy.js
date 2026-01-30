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
                <p className="mb-0 small text-uppercase fw-bold" style={{ letterSpacing: '2px', color: '#ffb300' }}>
                  Directorate of Sports and Youth Affairs
                </p>
              </div>

              {/* Policy Content with Scrollable Area for longer text */}
              <div 
                className="policy-content custom-scrollbar" 
                style={{ fontSize: '0.95rem', lineHeight: '1.6', maxHeight: '50vh', overflowY: 'auto', paddingRight: '10px' }}
              >
                <p className="text-white">
                  As a general rule, this website does not collect Personal Information about you when you visit the site. You can generally visit the site without revealing Personal Information, unless you choose to provide such information.
                </p>

                <h6 className="fw-bold" style={{ color: '#ffb300' }}>Site Visit Data:</h6>
                <p className="text-white">This website records your visit and logs the following information for statistical purposes:</p>
                <ul className="text-white" style={{ borderLeft: '2px solid #ffb300' }}>
                  <li>Server address and top-level domain (e.g. .gov, .com, .in, etc.)</li>
                  <li>Type of browser used and date/time of access</li>
                  <li>Pages accessed and documents downloaded</li>
                  <li>The previous Internet address from which you linked directly to this site</li>
                </ul>

                <Row className="mb-4">
                  <Col md={6}>
                    <h6 className="fw-bold" style={{ color: '#ffb300' }}>Cookies:</h6>
                    <p className="text-white">A cookie is a piece of software code that an internet web site sends to your browser when you access information at that site. This site does not use cookies.</p>
                  </Col>
                  <Col md={6}>
                    <h6 className="fw-bold" style={{ color: '#ffb300' }}>Email Management:</h6>
                    <p className="text-white">Your email address will only be recorded if you choose to send a message. It will only be used for the purpose for which you have provided it and will not be added to a mailing list. Your email address will not be used for any other purpose, and will not be disclosed, without your consent.</p>
                  </Col>
                </Row>

                <div className="p-3 rounded-3" style={{ background: 'rgb(18, 59, 172)', borderLeft: '4px solid #ffb300' }}>
                  <h6 className="fw-bold mb-1" style={{ color: '#ffb300' }}>Note:</h6>
                  <p className="text-white italic">
                    The use of the term "Personal Information" in this privacy statement refers to any information from which your identity is apparent or can be reasonably ascertained.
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