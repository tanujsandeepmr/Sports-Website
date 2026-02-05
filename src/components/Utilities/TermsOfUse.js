import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const TermsOfUse = () => {
  const [activeSection, setActiveSection] = useState('disclaimer');
  const scrollContainerRef = useRef(null);

  const sections = [
    { id: 'disclaimer', title: 'Disclaimer' },
    { id: 'privacy', title: 'Privacy Policy' },
    { id: 'linking', title: 'Linking Policy' },
    { id: 'copyright', title: 'Copyright Policy' },
    { id: 'legal', title: 'Legal Notice' },
  ];

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollPosition = container.scrollTop + (container.offsetHeight / 3);

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        const { offsetTop, offsetHeight } = element;
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveSection(section.id);
        }
      }
    });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: element.offsetTop - 10,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="terms-section d-flex align-items-center"
      style={{ 
        height: '90vh', overflow: 'hidden',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/Assets/Images/AccessibilityStatementBG.webp')`,
        backgroundSize: 'cover', backgroundPosition: 'center 5%', backgroundAttachment: 'fixed'
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col lg={11}>
            <div 
              className="p-0 rounded-4 shadow-lg overflow-hidden d-flex" 
              style={{ 
                background: 'rgba(255, 255, 255, 0.12)', 
                backdropFilter: 'blur(20px) saturate(180%)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                height: '70vh'
              }}
            >
              {/* Sidebar Navigation */}
              <div className="p-4 border-end" style={{ width: '280px', borderColor: 'rgba(255, 255, 255, 0.2)', background: 'rgba(0, 0, 0, 0.25)' }}>
                <h5 className="fw-bold mb-4" style={{ color: '#ffb300' }}>Terms of Use</h5>
                <div className="flex-column d-flex">
                  {sections.map((sec) => (
                    <div 
                      key={sec.id}
                      onClick={() => scrollToSection(sec.id)}
                      className="mb-2 rounded-2 transition-all text-start p-3"
                      style={{ 
                        color: '#ffffff', 
                        cursor: 'pointer',
                        
                        // Gradient highlight remains dynamic
                        background: activeSection === sec.id 
                          ? 'linear-gradient(90deg, #0730f8, #0bb5f879)' 
                          : 'transparent',
                        
                        fontWeight: activeSection === sec.id ? '700' : '400',
                        fontSize: '0.95rem',
                        
                        // Active section is fully opaque, others are slightly faded white
                        opacity: activeSection === sec.id ? '1' : '0.8',
                        transition: '0.3s ease all'
                      }}
                    >
                      {sec.title}
                    </div>
                  ))}
                </div>
              </div>

              {/* Scrolling Content Area */}
              <div 
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className="p-5 custom-scrollbar" 
                style={{ flex: 1, overflowY: 'auto', position: 'relative' }}
              >
                <div id="disclaimer" className="mb-5 border-bottom pb-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <h4 style={{ color: '#ffb300' }} className="fw-bold mb-3">Disclaimer</h4>
                  <p className="text-white small opacity-90">This Portal is designed, developed and hosted by official website of Government of Puducherry. Though all efforts have been made to ensure the accuracy and currency of the content on this Portal, the same should not be construed as a statement of law or used for any legal purposes. Users are advised to verify/check any information with the relevant Government department(s) and/or other source(s), and to obtain any appropriate professional advice before acting on the information provided in the Portal.</p>
                </div>

                <div id="privacy" className="mb-5 border-bottom pb-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <h4 style={{ color: '#ffb300' }} className="fw-bold mb-3">Privacy Policy</h4>
                  <p className="text-white small opacity-90">Official website of Government of Puducherry Portal does not automatically capture any specific personal information from you,(like name, phone number or e-mail address), that allows us to identify you individually. If this Portal requests you to provide personal information, you will be informed for the particular purposes for which the information is gathered and adequate security measures will be taken to protect your personal information. We do not sell or share any personally identifiable information volunteered on the India Portal site to any third party (public/private). Any information provided to this Portal will be protected from loss, misuse, unauthorized access or disclosure, alteration, or destruction. We gather certain information about the User, such as Internet protocol (IP) addresses, domain name, browser type, operating system, the date and time of the visit and the pages visited. We make no attempt to link these addresses with the identity of individuals visiting our site unless an attempt to damage the site has been detected.</p>
                </div>

                <div id="linking" className="mb-5 border-bottom pb-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <h4 style={{ color: '#ffb300' }} className="fw-bold mb-3">Linking Policy</h4>
                  <p className="text-white small opacity-90 mb-3">Links to official website of Government of Puducherry website by other websites We do not object to you linking directly to the information that is hosted on this Portal and no prior permission is required for the same. However, we would like you to inform us about any links provided to this Portal so that you can be informed of any changes or updations therein. Also, we do not permit our pages to be loaded into frames on your site. The pages belonging to this Portal must load into a newly opened browser window of the User. Links to external websites/portals At many places in this Portal, you shall find links to other websites/portals. This links have been placed for your convenience. official website of Government of Puducherry is not responsible for the contents and reliability of the linked websites and does not necessarily endorse the views expressed in them. Mere presence of the link or its listing on this Portal should not be assumed as endorsement of any kind. We cannot guarantee that these links will work all the time and we have no control over availability of linked pages.</p>
                </div>

                <div id="copyright" className="mb-5 border-bottom pb-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <h4 style={{ color: '#ffb300' }} className="fw-bold mb-3">Copyright Policy</h4>
                  <p className="text-white small opacity-90">All copyrights are reserved with the official website of Government of Puducherry. The material posted on the website may be reproduced without formal permission for the purposes of non-commercial research, private study, review and news reporting provided that the material is appropriately attributed. However, the material has to be reproduced accurately and not to be used in a derogatory manner or in a misleading context. The permissions to reproduce this material shall not extend to any material which is identified as being copyright of a third party. Authorisation to reproduce such material must be obtained from the copyright holders concerned.</p>
                </div>

                <div id="legal" className="mb-5 pb-5">
                  <h4 style={{ color: '#ffb300' }} className="fw-bold mb-3">Legal Notice Policy</h4>
                  <p className="text-white small opacity-90">All content of this site is owned or controlled by official website of Government of Puducherry and is protected by copyright laws and international treaties. You may download content only for your personal use for non-commercial purposes but no modification or further reproduction of the content is permitted. The content may otherwise not be copied or used in any way. We will use reasonable efforts to include up-to-date and accurate information in this site, but makes no representations, warranties or assurances as to the accuracy, currency, or completeness of the information provided. We shall not be liable for any damages or injury resulting from your access to, or inability to access, this site or from your reliance on any information provided at this site. This site may provide links or references to other sites but we have no responsibility for the content of such other sites and shall not be liable for any damages or injury arising from that content. Any links to other sites are provided as merely a convenience to the users of this site. The trademarks, service marks, trade names, trade dress and products in this site are protected in the United States and internationally. No use of any of these may be made without the prior, written authorization of the owners of this site, except to identify the products or services of the company. Any Personally Identifiable Information in electronic communications to this site is governed by this site's Privacy Policy. We shall be free to use or copy all other information in any such communications, including any ideas, inventions, concepts, techniques or know-how disclosed therein, for any purposes. Such purposes may include disclosure to third parties and/or developing, manufacturing and/or marketing goods or services. The sender of any communications to this site or otherwise to us shall be responsible for the content and information contained therein, including its truthfulness and accuracy.</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default TermsOfUse;