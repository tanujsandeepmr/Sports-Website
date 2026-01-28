import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const CopyrightPolicy = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="copyright-section d-flex align-items-center"
      style={{ 
        height: '90vh', 
        overflow: 'hidden',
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
            {/* Minimal Glass Container */}
            <div 
              className="p-4 p-md-5 rounded-4 shadow-lg" 
              style={{ 
                background: 'rgba(10, 10, 10, 0.001)', 
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(243, 200, 9, 0.75)',
                color: '#fff' 
              }}
            >
              {/* Header */}
              <div className="mb-5 border-bottom pb-4" style={{ borderColor: 'rgba(255, 179, 0, 0.3)' }}>
                <div className="mb-2">
                   <h1 className="fw-bold mb-0" style={{ color: '#ffb300', letterSpacing: '-0.5px' }}>
                    Copyright Policy
                   </h1>
                </div>
                <p className="opacity-75 mb-0 small text-uppercase fw-semibold" style={{ letterSpacing: '2px', color: '#fffb00' }}>
                  Directorate of Sports and Youth Affairs
                </p>
              </div>

              {/* Policy Content */}
              <div className="policy-content" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>
                <p className="mb-0">
                  The contents of this website may not be reproduced partially or fully, without due permission from Government of Puducherry. If referred to as a part of another publication, the source must be appropriately acknowledged. The contents of this website cannot be used in any misleading or objectionable context.
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default CopyrightPolicy;