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
                background: 'rgba(243, 240, 240, 0.6)', 
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(243, 200, 9, 0.4)',
                color: '#fff' 
              }}
            >
              {/* Header */}
              <div className="mb-4 border-bottom pb-3" style={{ borderColor: 'rgba(255, 179, 0, 0.3)' }}>
                <h1 className="fw-bold mb-0" style={{ color: '#ffb300', letterSpacing: '-0.5px', fontSize:"48px" }}>
                  State Portal FAQ
                </h1>
                <p className="mb-0 small text-uppercase fw-semibold" style={{ color: '#092feb', letterSpacing: '2px', fontSize:"18px" }}>
                  Government of Puducherry
                </p>
              </div>

              {/* Scrollable Accordion Area */}
              <div style={{ maxHeight: '55vh', overflowY: 'auto', paddingRight: '10px' }} className="custom-scrollbar">
                <Accordion flush className="custom-faq-accordion">
                  
                  <Accordion.Item eventKey="0" style={{ background: 'transparent', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <Accordion.Header><span style={{ color: '#092feb', fontWeight: '600', fontSize :"20px" }}>1. What is a State Portal?</span></Accordion.Header>
                    <Accordion.Body className="text-white opacity-75" style={{ fontSize: "18px" }} >
                      State Portal will act as the electronic face of the Government. It will be the single source of information of all Government matters and will provide a single window interface for all transactional Government services for citizens, businesses and overseas people. All State Portals are expected to provide similar functionality with a similar user interface. However, in exact terms, portal functionality may vary from State to State.
                    </Accordion.Body>
                  </Accordion.Item>

                  <Accordion.Item eventKey="1" style={{ background: 'transparent', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <Accordion.Header>
                        <span style={{ color: '#092feb', fontWeight: '600', fontSize :"20px" }}>2. What are the core functionalities provided?</span>
                  </Accordion.Header>
                  <Accordion.Body className="text-white opacity-75" style={{ fontSize: "18px" }}>
                        <p className="mb-2">Core functionality provided by the State Portal includes:</p>
                        <ul className="list-unstyled ps-0">
                          <li className="mb-3">
                            <strong style={{ color: '#092feb' }}>• Provide information:</strong>
                            <ul className="list-unstyled ps-4 mt-1" style={{ borderLeft: '1px solid rgba(121, 134, 203, 0.3)' }}>
                              <li>i. About Government Departments, Organizations, etc.</li>
                              <li>ii. Related to Government structure, budget, notifications, and schemes.</li>
                        </ul>
                        </li>
      
                        <li className="mb-3">
                        <strong style={{ color: '#092feb' }}>• Transactional Services:</strong>
                            <ul className="list-unstyled ps-4 mt-1" style={{ borderLeft: '1px solid rgba(121, 134, 203, 0.3)' }}>
                            <li>i. For citizens, businesses, and overseas people.</li>
                                <li>ii. Integrated from all Government Departments.</li>
                            </ul>
                          </li>

                        <li className="mb-2">                     
                          <span style={{ color: '#092feb' }}>•</span> Deliver all Government services in an integrated fashion.
                        </li>
      
                        <li className="mb-2">
                          <span style={{ color: '#092feb' }}>•</span> Electronic submission of application forms for various services.
                        </li>

                        <li className="mb-2">
                          <span style={{ color: '#092feb' }}>•</span> Real-time status reporting, inquiry, and payment acceptance.
                        </li>

                        <li className="mb-2">
                          <span style={{ color: '#092feb' }}>•</span> Content personalization, self-service, and portal usage reporting.
                        </li>

                        <li className="mb-2">
                          <span style={{ color: '#092feb' }}>•</span> Web-based interface for Departments to contribute and manage content.
                        </li>

                        <li className="mt-3 pt-2 border-top border-secondary">
                          <em>The State Portal is designed to be highly available, responsive, secured, and accessible to all.</em>
                        </li>
                      </ul>
                    </Accordion.Body>
                  </Accordion.Item>

                  <Accordion.Item eventKey="2" style={{ background: 'transparent', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <Accordion.Header><span style={{ color: '#092feb', fontWeight: '600', fontSize:"20px" }}>3. E-Mail ID to which queries on State Portal may be made?</span></Accordion.Header>
                    <Accordion.Body className="text-white opacity-75" style={{ fontSize: "18px" }}>
                      General queries can be sent to <strong>pyportal[dot]pon[at]nic[dot]in</strong>. .
                    </Accordion.Body>
                  </Accordion.Item>

                  <Accordion.Item eventKey="3" style={{ background: 'transparent', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <Accordion.Header><span style={{ color: '#092feb', fontWeight: '600', fontSize: "20px" }}>4. E-Mail ID to which Departmental queries may be made?</span></Accordion.Header>
                    <Accordion.Body className="text-white opacity-75 " style={{ fontSize: "18px" }}>
                      Departmental queries may be raised at the respective Departmental e-Mail IDs provided in the ‘e-Mail Contacts’ under ‘Contacts’.
                    </Accordion.Body>
                  </Accordion.Item>

                  <Accordion.Item eventKey="4" style={{ background: 'transparent', borderBottom: 'none' }}>
                    <Accordion.Header><span style={{ color: '#092feb', fontWeight: '600', fontSize:"20px" }}>5. Who has designed the State Portal?</span></Accordion.Header>
                    <Accordion.Body className="text-white opacity-75" style={{ fontSize: "18px" }}>
                      M/s. Infosys Ltd. the Implementing Agency of the State Portal has designed the State Portal. Before inauguration of the State Portal, the same has been tested by the STQC (Standardization Testing and Quality Certification) Directorate of the Ministry of Electronics and Information Technology, Govt. of India
                    </Accordion.Body>
                  </Accordion.Item>

                  <Accordion.Item eventKey="5" style={{ background: 'transparent', borderBottom: 'none' }}>
                    <Accordion.Header><span style={{ color: '#092feb', fontWeight: '600', fontSize:"20px" }}>6. Who manages the content in the State Portal?</span></Accordion.Header>
                    <Accordion.Body className="text-white opacity-75" style={{ fontSize: "18px" }}>
                      A team of Officials in the Directorate of Information Technology, Puducherry is managing the content update works in the State Portal of Government of Puducherry.
                    </Accordion.Body>
                  </Accordion.Item>

                  <Accordion.Item eventKey="6" style={{ background: 'transparent', borderBottom: 'none' }}>
                    <Accordion.Header><span style={{ color: '#092feb', fontWeight: '600', fontSize:"20px" }}>7. What is the Nodal Agency in Government of Puducherry for State Portal project?</span></Accordion.Header>
                    <Accordion.Body className="text-white opacity-75" style={{ fontSize: "18px" }}>
                      Puducherry e-Governance Society – An Undertaking of Government of Puducherry under the Directorate of Information Technology is the Nodal Agency for State Portal project.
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