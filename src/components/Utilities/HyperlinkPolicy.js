import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const HyperlinkPolicy = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="hyperlink-section d-flex align-items-center"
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
                  Hyperlink Policy
                </h1>
                <p className="mb-0 small text-uppercase fw-bold" style={{ letterSpacing: '2px', color: '#ffee00' }}>
                  Directorate of Sports and Youth Affairs
                </p>
              </div>

              {/* Policy Content with Fixed Alignment */}
              <div className="policy-content" style={{ fontSize: '1.02rem', lineHeight: '1.7' }}>
                
                <section className="mb-4">
                  <h5 className="fw-bold mb-2" style={{ color: '#ffb300' }}>Links to External Websites/Portals</h5>
                  <p className="text-white">
                    At many places in this website, you shall find links to other websites/portals. These links have been placed for your convenience. Government of Puducherry is not responsible for the contents and reliability of the linked websites and does not necessarily endorse the views expressed in them.
                  </p>
                  <p className="text-white">
                    Mere presence of the link or its listing on this website should not be assumed as endorsement of any kind. We cannot guarantee that these links will work all the time and we have no control over availability of linked pages.
                  </p>
                </section>

                <section>
                  <h5 className="fw-bold mb-2" style={{ color: '#ffb300' }}>Links to Government of Puducherry Website</h5>
                  <p className="text-white">
                    Prior permission is required before hyperlinks are directed from any website/portal to this site. Permission for the same, stating the nature of the content on the pages from where the link has to be given and the exact language of the hyperlink, should be obtained by sending a request to: 
                    <strong className="fw-bold mb-2" style={{ color: '#ffb300' }}> pyportal[dot]pon[at]nic[dot]in</strong>
                  </p>
                </section>

              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default HyperlinkPolicy;