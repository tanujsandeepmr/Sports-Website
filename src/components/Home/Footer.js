import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; 
import PartnersCarousel from "../PartnersCarousel/PartnersCarousel";
import '../Styles/Footer.css';

const Footer = () => {
  const [visitorCount, setVisitorCount] = useState(() => {
    const cached = localStorage.getItem('cached_visitor_count');
    return cached ? parseInt(cached) : 0; 
  });

  useEffect(() => {
    const fetchGlobalCount = async () => {
      const hasCounted = sessionStorage.getItem('global_session_counted');
      
      try {
        const targetUrl = !hasCounted 
          ? `https://api.counterapi.dev/v1/sports_website_puducherry/visitor_count_v2/up`
          : `https://api.counterapi.dev/v1/sports_website_puducherry/visitor_count_v2`;

        const response = await fetch(targetUrl);
        if (!response.ok) throw new Error('API Response not OK');

        const data = await response.json();

        if (data && typeof data.count === 'number') {
          const newCount = data.count;
          setVisitorCount(newCount);
          localStorage.setItem('cached_visitor_count', newCount.toString());
          
          if (!hasCounted) {
            sessionStorage.setItem('global_session_counted', 'true');
          }
        }
      } catch (error) {
        console.error("Counter Error:", error);
        const cached = localStorage.getItem('cached_visitor_count');
        setVisitorCount(cached ? parseInt(cached) : '---');
      }
    };
    fetchGlobalCount();
  }, []);

  const floatingShapes = [
    { icon: 'bi-trophy', size: '180px', top: '5%', left: '2%', duration: 20 },
    { icon: 'bi-award', size: '140px', top: '35%', left: '82%', duration: 25 },
    { icon: 'bi-bicycle', size: '120px', top: '55%', left: '10%', duration: 22 },
    { icon: 'bi-dribbble', size: '100px', top: '15%', left: '65%', duration: 18 },
    { icon: 'bi-patch-check-fill', size: '90px', top: '65%', left: '75%', duration: 24 },
    { icon: 'bi-megaphone', size: '110px', top: '45%', left: '45%', duration: 19 },
  ];

  // Social Media Data
  const socialLinks = [
    { icon: 'bi-facebook', url: '#', color: '#1877F2' },
    { icon: 'bi-twitter-x', url: '#', color: '#000000' },
    { icon: 'bi-instagram', url: '#', color: '#E4405F' },
    { icon: 'bi-youtube', url: '#', color: '#FF0000' }
  ];

  return (
    <footer className="main-footer">
      <div className="logo-strip py-5 bg-white">
        <Container>
          <PartnersCarousel />
        </Container>
      </div>

      <div className="footer-content text-white pt-5 pb-0 position-relative overflow-hidden" style={{ minHeight: '450px' }}>
        <div className="footer-floating-decorations">
          {floatingShapes.map((shape, index) => (
            <motion.i
              key={index}
              className={`bi ${shape.icon} floating-element`}
              animate={{ y: [0, -40, 0], rotate: [0, 15, -15, 0], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: shape.duration, repeat: Infinity, ease: "easeInOut" }}
              style={{ position: 'absolute', fontSize: shape.size, top: shape.top, left: shape.left, zIndex: 1, filter: 'blur(1px)' }}
            />
          ))}
        </div>

        <Container fluid className="px-lg-5 position-relative" style={{ zIndex: 5 }}>
          <Row className="g-5">
            <Col lg={5}>
              <div className="d-flex align-items-center mb-4">
                <img src="/Assets/Images/Sports-Logo.png" alt="Govt Logo" className="footer-govt-logo me-3" />
                <div>
                  <h5 className="mb-0 fw-bold">Directorate of Sports and Youth Affairs</h5>
                  <p className="mb-0">Puducherry</p>
                </div>
              </div>

              <div className="contact-info small opacity-90">
                <div className="manager-box mb-4 p-3 rounded" style={{ background: 'rgba(255,255,255,0.05)', borderLeft: '4px solid #ffb300' }}>
                  <p className="mb-0">For any query regarding this website, please contact the Web Information Manager</p>
                  <p className="mb-0 fw-bold text-white">T. Sudhakar, Director of Sports and Youth Affairs</p>
                </div>

                <div className="details-grid">
                  <p className="mb-2 d-flex align-items-start">
                    <i className="bi bi-geo-alt-fill text-warning me-3 mt-1"></i>
                    <span><strong>Address:</strong> Directorate Of Sports & Youth Affairs, Perunthalaiver Kamarajar Centenary, Education Complex, Anna Nagar, Nellithope, Puducherry - 605 006. </span>
                  </p>
                  
                  <p className="mb-2 d-flex align-items-center">
                    <i className="bi bi-alarm-fill text-warning me-3"></i>
                    <span><strong>Hours:</strong> 8:45 AM – 1:00 PM & 2:00 PM – 5:45 PM</span>
                  </p>

                  <p className="mb-2 d-flex align-items-center">
                    <i className="bi bi-telephone-fill text-warning me-3"></i>
                    <span><strong>Phone:</strong> 0413-2207210, 2207356</span>
                  </p>

                  <p className="mb-4 d-flex align-items-center">
                    <i className="bi bi-envelope-fill text-warning me-3"></i>
                    <span><strong>Email:</strong> <a href="mailto:director-sports@py.gov.in" className="text-white text-decoration-none">director-sports@py.gov.in</a></span>
                  </p>
                </div>

                <div className="visitor-badge py-2 px-4 rounded-pill d-inline-flex align-items-center shadow-sm" 
                    style={{ background: '#ffb300', color: '#1a237e', border: '1px solid #ffa000' }}>
                  <span className="live-pulse-dot me-2"></span>
                  <i className="bi bi-people-fill me-2"></i>
                  <span className="fw-bold">Visitors: {visitorCount.toLocaleString()}</span>
                </div>
              </div>
            </Col>

            <Col lg={3} md={6}>
              <ul className="footer-links list-unstyled ps-lg-5">
                <li className="mb-3"><Link to="/accessibility-statement">Accessibility Statement</Link></li>
                <li className="mb-3"><Link to="/copyright">Copyright Policy</Link></li>
                <li className="mb-3"><Link to="/sitemap">SiteMap</Link></li>
                <li className="mb-3"><Link to="/faq">FAQ</Link></li>
                <li className="mb-3"><Link to="/contact-us">Contact Us</Link></li>
                <li className="mb-3"><a href="#feedback">Feedback</a></li>
                <li className="mb-3"><a href="#policy">Website Policy</a></li>
              </ul>
            </Col>

            <Col lg={4} md={6} className="d-flex flex-column justify-content-between">
              <ul className="footer-links list-unstyled">                
                {/*<li className="mb-3"><a href="#program">School Immunization Programme</a></li>
                <li className="mb-3"><a href="#achievements">Monthly Achievements</a></li>
                <li className="mb-3"><a href="#reader">Screen Reader Access</a></li>*/}
                <li className="mb-3"><Link to="/hyperlink-policy">Hyperlink Policy</Link></li>
                <li className="mb-3"><Link to="/privacy-policy">Privacy Policy</Link></li>
                <li className="mb-3"><Link to="/terms">Terms Of Use</Link></li>
                <li className="mb-3"><Link to="/disclaimer">Disclaimer</Link></li>
              </ul>

              {/* Minimalist Social Media Section (Right Side Bottom) */}
              <div className="social-media-wrapper d-flex flex-column align-items-end mt-4">
                <p className="small mb-3 opacity-75 fw-bold text-uppercase" style={{ letterSpacing: '1px' }}>Connect With Us</p>
                <div className="d-flex gap-3">
                  {socialLinks.map((social, idx) => (
                    <motion.a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon-btn"
                      whileHover={{ y: -5, scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      style={{ 
                        width: '40px', 
                        height: '40px', 
                        borderRadius: '10px', 
                        background: 'rgba(255,255,255,0.08)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.1)',
                        fontSize: '1.2rem',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <i className={`bi ${social.icon}`}></i>
                    </motion.a>
                  ))}
                </div>
              </div>
            </Col>
          </Row>

          <hr className="mt-5 mb-4 opacity-25" />
          <div className="text-center small opacity-75 pb-4 mb-0">
            © Designed & Developed by Puducherry e-Governance Society, Directorate of Information Technology, Government of Puducherry
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;