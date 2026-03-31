import React, { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
  IoLocationOutline, 
  IoCallOutline, 
  IoMailOutline, 
  IoTimeOutline, 
  IoPersonOutline,
  IoGlobeOutline 
} from "react-icons/io5";

const ContactUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="contact-section py-5 min-vh-100 d-flex align-items-center"
      style={{ 
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/Assets/Images/AccessibilityStatementBG.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center', 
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
                backdropFilter: 'blur(15px)',
                border: '1px solid rgba(243, 200, 9, 0.75)',
                color: '#fff' 
              }}
            >
              {/* Header */}
              <div className="mb-5 border-bottom pb-4" style={{ borderColor: 'rgba(255, 179, 0, 0.3)' }}>
                <div className="mb-2">
                   <h1 className="fw-bold mb-0" style={{ color: '#ffb300', letterSpacing: '-0.5px' }}>
                    Contact Us
                   </h1>
                </div>
                <p className="opacity-75 mb-0 small text-uppercase fw-semibold" style={{ letterSpacing: '2px', color: '#fffb00' }}>
                  Directorate of Sports and Youth Affairs, Puducherry
                </p>
              </div>

              <Row className="g-5">
                {/* Left Side: Web Information Manager */}
                <Col md={6}>
                  <div className="p-4 rounded-3 h-100" style={{ background: 'rgba(26, 35, 126, 0.4)', border: '1px solid rgba(255, 179, 0, 0.3)' }}>
                    <h5 className="fw-bold mb-4 d-flex align-items-center" style={{ color: '#ffb300' }}>
                      <IoGlobeOutline className="me-2" /> Web Information Manager
                    </h5>
                    <div className="d-flex mb-3">
                      <IoPersonOutline className="me-3 fs-4 text-warning" />
                      <div>
                        <h6 className="mb-1 fw-bold">T. Sudhakar</h6>
                        <p className="small opacity-90">Director of Sports and Youth Affairs</p>
                      </div>
                    </div>
                    <p className="small opacity-80" style={{ lineHeight: '1.6' }}>
                      For any query regarding this website, please contact the Web Information Manager.
                    </p>
                  </div>
                </Col>

                {/* Right Side: Contact Details */}
                <Col md={6}>
                  <div className="d-flex flex-column gap-4">
                    {/* Address */}
                    <div className="d-flex align-items-start">
                      <div className="icon-box p-2 rounded-circle me-3" style={{ background: '#ffb300', color: '#000' }}>
                        <IoLocationOutline size={20} />
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: '#ffb300' }}>Office Address</h6>
                        <p className="small mb-0 opacity-90">
                          Directorate Of Sports & Youth Affairs,<br />
                          Perunthalaiver Kamarajar Centenary Education Complex,<br />
                          Anna Nagar, Nellithope, Puducherry - 605 006.
                        </p>
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="d-flex align-items-start">
                      <div className="icon-box p-2 rounded-circle me-3" style={{ background: '#ffb300', color: '#000' }}>
                        <IoTimeOutline size={20} />
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: '#ffb300' }}>Working Hours</h6>
                        <p className="small mb-0 opacity-90">
                          8:45 AM – 1:00 PM<br />
                          2:00 PM – 5:45 PM
                        </p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="d-flex align-items-start">
                      <div className="icon-box p-2 rounded-circle me-3" style={{ background: '#ffb300', color: '#000' }}>
                        <IoCallOutline size={20} />
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: '#ffb300' }}>Phone Numbers</h6>
                        <p className="small mb-0 opacity-90">
                          0413-2207210, 2207356
                        </p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="d-flex align-items-start">
                      <div className="icon-box p-2 rounded-circle me-3" style={{ background: '#ffb300', color: '#000' }}>
                        <IoMailOutline size={20} />
                      </div>
                      <div>
                        <h6 className="fw-bold mb-1" style={{ color: '#ffb300' }}>Email Address</h6>
                        <p className="small mb-0 opacity-90">
                          director-sports@py.gov.in
                        </p>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default ContactUs;