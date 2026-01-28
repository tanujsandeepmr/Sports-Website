import React from 'react';
import { Container, Row, Col, Accordion } from 'react-bootstrap';
import { motion } from 'framer-motion';

const FAQ = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="faq-section d-flex align-items-center"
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
          <Col lg={10} xl={9}>
            <div 
              className="p-4 p-md-5 rounded-4 shadow-lg" 
              style={{ 
                background: 'rgba(10, 10, 10, 0.001)', 
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(243, 200, 9, 0.4)',
                color: '#fff' 
              }}
            >
              {/* Header */}
              <div className="mb-4 border-bottom pb-3" style={{ borderColor: 'rgba(255, 179, 0, 0.3)' }}>
                <h1 className="fw-bold mb-0" style={{ color: '#ffb300', letterSpacing: '-0.5px' }}>
                  State Portal FAQ
                </h1>
                <p className="mb-0 small text-uppercase fw-semibold" style={{ color: '#7986cb', letterSpacing: '2px' }}>
                  Government of Puducherry
                </p>
              </div>

              {/* Scrollable Accordion Area */}
              <div style={{ maxHeight: '55vh', overflowY: 'auto', paddingRight: '10px' }} className="custom-scrollbar">
                <Accordion flush className="custom-faq-accordion">
                  
                  <Accordion.Item eventKey="0" style={{ background: 'transparent', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <Accordion.Header><span style={{ color: '#7986cb', fontWeight: '600' }}>1. What is a State Portal?</span></Accordion.Header>
                    <Accordion.Body className="text-white opacity-75 small">
                      The State Portal acts as the electronic face of the Government. It is a single source of information for all Government matters and provides a single window interface for transactional services for citizens, businesses, and overseas people.
                    </Accordion.Body>
                  </Accordion.Item>

                  <Accordion.Item eventKey="1" style={{ background: 'transparent', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <Accordion.Header><span style={{ color: '#7986cb', fontWeight: '600' }}>2. What are the core functionalities provided?</span></Accordion.Header>
                    <Accordion.Body className="text-white opacity-75 small">
                      Key features include providing information about Departments, Government schemes, and budgets. It also enables electronic submission of applications, status tracking, payment acceptance, and integrated service delivery.
                    </Accordion.Body>
                  </Accordion.Item>

                  <Accordion.Item eventKey="2" style={{ background: 'transparent', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <Accordion.Header><span style={{ color: '#7986cb', fontWeight: '600' }}>3. How can I make queries regarding the Portal?</span></Accordion.Header>
                    <Accordion.Body className="text-white opacity-75 small">
                      General queries can be sent to <strong>pyportal[dot]pon[at]nic[dot]in</strong>. For Department-specific queries, please use the email IDs listed under 'e-Mail Contacts' in the Contacts section.
                    </Accordion.Body>
                  </Accordion.Item>

                  <Accordion.Item eventKey="3" style={{ background: 'transparent', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <Accordion.Header><span style={{ color: '#7986cb', fontWeight: '600' }}>4. Who designed and tested the State Portal?</span></Accordion.Header>
                    <Accordion.Body className="text-white opacity-75 small">
                      It was designed by M/s. Infosys Ltd. and tested by the STQC Directorate of the Ministry of Electronics and Information Technology, Govt. of India, ensuring high standards of security and quality.
                    </Accordion.Body>
                  </Accordion.Item>

                  <Accordion.Item eventKey="4" style={{ background: 'transparent', borderBottom: 'none' }}>
                    <Accordion.Header><span style={{ color: '#7986cb', fontWeight: '600' }}>5. Who manages the content and project nodal activities?</span></Accordion.Header>
                    <Accordion.Body className="text-white opacity-75 small">
                      Content is managed by the Directorate of Information Technology, Puducherry. The <strong>Puducherry e-Governance Society (PeGS)</strong> serves as the Nodal Agency for the project.
                    </Accordion.Body>
                  </Accordion.Item>

                </Accordion>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default FAQ;