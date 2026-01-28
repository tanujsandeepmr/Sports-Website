import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const AccessibilityStatement = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="accessibility-section py-5 min-vh-100 d-flex align-items-center"
      style={{ 
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/Assets/Images/AccessibilityStatementBG.webp')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 5%',
        backgroundAttachment: 'fixed', 
        backgroundRepeat: 'no-repeat'
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col lg={9} xl={8}>
            <div 
              className="p-4 p-md-5 rounded-4 shadow-lg" 
              style={{ 
                background: 'rgba(10, 10, 10, 0.001)', 
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(243, 200, 9, 0.75)',
                color: '#fff' 
              }}
            >
              <div className="mb-5 border-bottom pb-4" style={{ borderColor: 'rgba(255, 179, 0, 0.3)' }}>
                <div className="mb-2">
                   <h1 className="fw-bold mb-0" style={{ color: '#ffb300', letterSpacing: '-0.5px' }}>
                    Accessibility Statement
                   </h1>
                </div>
                <p className="opacity-75 mb-0 small text-uppercase fw-semibold" style={{ letterSpacing: '2px', color: '#fffb00' }}>
                  Directorate of Sports and Youth Affairs
                </p>
              </div>
              <div className="accessibility-content" style={{ fontSize: '1.05rem' }}>
                <p className="mb-4">
                  The Official website of the Government of Puducherry has been built with an aim to provide maximum accessibility and usability to its visitors.
                </p>

                <div className="mb-5 opacity-90" style={{ lineHeight: '1.8' }}>
                  <p className="mb-4">
                    This website can be viewed from a variety of devices such as Desktop or Laptop computers, 
                    web-enabled mobile devices, WAP phones, PDAs, etc. However, currently Portable Document 
                    Format (PDF) files are not fully accessible.
                  </p>

                  <p className="mb-4">
                    We aim to be standards compliant and follow principles of usability and universal design, 
                    which should help all visitors of this website.
                  </p>

                  <p className="mb-4">
                    This website is designed to meet the Guidelines for Indian Government Websites and 
                    also adheres to level AA of the Web Content Accessibility Guidelines (W.C.A.G.) 2.0 
                    laid down by the World Wide Web Consortium (W.3.C.).
                  </p>

                  <p className="mb-4">
                    Part of the information in the website is also made available through links to external Websites. 
                    External Websites are maintained by the respective departments who are responsible for making 
                    their sites accessible.
                  </p>
                </div>
                <div className="p-4 rounded-3 shadow-sm" style={{ background: '#1a237e', border: '1px solid #ffb300' }}>
                  <div className="d-flex align-items-center mb-2">
                    <i className="bi bi-chat-left-dots-fill me-2" style={{ color: '#ffb300' }}></i>
                    <h2 className="h5 fw-bold mb-0" style={{ color: '#ffb300' }}>Feedback</h2>
                  </div>
                  <p className="small mb-0 text-white opacity-90">
                    If you face any problem or have suggestions regarding the accessibility of this website, 
                    please do let us know the nature of the problem along with your contact information to 
                    get back to you at the earliest.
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

export default AccessibilityStatement;