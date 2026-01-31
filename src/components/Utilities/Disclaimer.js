import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const Disclaimer = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="disclaimer-section d-flex align-items-center"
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
          <Col lg={9} xl={8}>
            {/* White Tint Glassmorphism Container */}
            <div 
              className="p-4 p-md-5 rounded-4 shadow-lg" 
              style={{ 
                background: 'rgba(255, 255, 255, 0.12)', 
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
              }}
            >
              {/* Header Section */}
              <div className="mb-4 border-bottom pb-3" style={{ borderColor: 'rgba(255, 179, 0, 0.3)' }}>
                <div className="mb-2">
                   <h1 className="fw-bold mb-0" style={{ color: '#ffb300', letterSpacing: '-0.5px' }}>
                    Disclaimer
                   </h1>
                </div>
                <p className="mb-0 small text-uppercase fw-bold" style={{ letterSpacing: '2px', color: '#ffb300' }}>
                  Directorate of Sports and Youth Affairs
                </p>
              </div>

              {/* Policy Content */}
              <div className="policy-content" style={{ fontSize: '1rem', lineHeight: '1.6', color: '#f1efef' }}>
                <p className="mb-3 fw-semibold">
                  This Website is maintained by <strong>Government of Puducherry</strong>.
                </p>
                
                <p className="mb-3">
                  The contents of this website are for information purposes only, enabling the public at large to have quick and easy access to information and do not have any legal sanctity. Though every effort is made to provide accurate and updated information, some details—such as contact numbers or names of officials—may change prior to an update on the site.
                </p>

                <p className="mb-3">
                  Hence, we do not assume any legal liability on the completeness, accuracy, or usefulness of the contents provided. Links to external sites are provided for convenience; we do not take responsibility for their content, nor does a link constitute an endorsement of their products or services.
                </p>

                <p className="mb-3">
                  Despite our best efforts, we do not guarantee that the documents in this site are free from infection by computer viruses.
                </p>

                <p className="mb-0 pt-2 border-top border-secondary border-opacity-25 italic">
                  We welcome your suggestions to improve this website and request that any errors be brought to our notice.
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default Disclaimer;