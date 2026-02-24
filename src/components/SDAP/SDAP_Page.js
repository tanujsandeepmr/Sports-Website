import React, { useEffect } from 'react'; // Removed unused useState
import { motion } from 'framer-motion';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { GiTrophy, GiProgression, GiFactory, GiAchievement, GiTargetPrize } from "react-icons/gi";
import './SDAP_Page.css';

const SDAPPage = () => {
  // Removed 'isDarkMode' state to fix ESLint warning

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Theme sync logic (Keeping the observer for future-proofing)
    const checkTheme = () => {
      // Logic here if you ever need to trigger side-effects on theme change
      // const theme = document.documentElement.getAttribute('data-theme');
    };
    
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    
    return () => observer.disconnect();
  }, []);

  const accentColor = "#ffb300"; // Signature Gold

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="sdap-page-wrapper">
      {/* HERO HEADER */}
      <div className="sdap-hero-section">
        <Container>
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge bg="warning" text="dark" className="mb-2 px-3 py-2 fw-bold uppercase">GOVERNMENT OF PUDUCHERRY</Badge>
            <h1 className="sdap-title fw-900">Sports Development <br/><span style={{ color: accentColor }}>Authority</span></h1>
            <div className="sdap-title-divider" style={{ backgroundColor: accentColor }}></div>
            <p className="sdap-subtitle">Directorate of Sports and Youth Affairs | P.K.C. Educational Complex, Anna Nagar, Puducherry</p>
          </motion.div>
        </Container>
      </div>

      <Container className="pb-5 bento-grid-container">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <Row className="g-4">
            
            {/* 1. SDAP COMPOSITION */}
            <Col lg={8}>
              <motion.div variants={itemVariants} className="bento-card main-feature shadow-sm">
                <div className="card-icon" style={{ color: accentColor }}><GiProgression /></div>
                <h3 className="fw-bold">SDAP Board Revision</h3>
                <p className="description-text">The existing composition of Sports Development Authority of Puducherry (SDAP) and the Executive Committee has been revised. </p>
                <div className="status-tag" style={{ borderLeftColor: accentColor }}>Status: Revised & Operational</div>
              </motion.div>
            </Col>

            {/* 2. MSP CASH AWARDS */}
            <Col lg={4}>
              <motion.div variants={itemVariants} className="bento-card highlight-card">
                <GiTrophy className="float-icon" style={{ color: accentColor }} />
                <h3 className="fw-bold text-white">MSP Cash Awards</h3>
                <p className="text-white-50">The scheme for grant of cash to medal winners of resident of the UT of Puducherry in various sports and events organized by the Ministry of Youth Affairs and Sports (MoYAS) has been proposed and the guidelines submitted for approval.</p>
                <div className="status-tag" style={{ borderLeftColor: accentColor }}>Scheme 2025</div>
              </motion.div>
            </Col>

            {/* 3. VIKSIT BHARATH STATS */}
            <Col lg={4}>
              <motion.div variants={itemVariants} className="bento-card stats-card border-top-gold">
                <h3 className="fw-bold">Viksit Bharath Quiz</h3>
                <div className="stats-row">
                  <div className="stat-item"><span>Puducherry</span><strong style={{ color: accentColor }}>10,969</strong></div>
                  <div className="stat-item"><span>Karaikal</span><strong style={{ color: accentColor }}>2,702</strong></div>
                  <div className="stat-item"><span>Mahe</span><strong style={{ color: accentColor }}>323</strong></div>
                  <div className="stat-item"><span>Yanam</span><strong style={{ color: accentColor }}>306</strong></div>
                </div>
                <div className="status-tag" style={{ borderLeftColor: accentColor }}>Total: 13,668 Registered</div>
              </motion.div>
            </Col>

            {/* 4. NATIONAL SPORTS DAY */}
            <Col lg={4}>
              <motion.div variants={itemVariants} className="bento-card">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h3 className="fw-bold m-0">National Sports Day</h3>
                  <GiTargetPrize style={{ color: accentColor, fontSize: '1.5rem' }} />
                </div>
                <p className="small text">National Sports Day competitions conducted in collaboration with SAI over a period of 8 days for various sports and Games. There were 2785 participants from different age category. Prize Distribution Function was organized on 29th September 2025 under the chairmanship of Hon’ble Chief Minister of Puducherry. Sundays on cycle Rally was flagged off by Hon’ble Lieutenant Governor on 31.08.2025. </p>
                <div className="event-date-stamp fw-bold" style={{ color: accentColor }}>AUG 23 — AUG 31, 2025</div>
              </motion.div>
            </Col>

            {/* 5. SAI COLLABORATION */}
            <Col lg={4}>
              <motion.div variants={itemVariants} className="bento-card glass-card">
                <h3 className="fw-bold">SAI Center of Excellence</h3>
                <p className="small">Notification initiated for High Performance recruitment: Coaches, Physiotherapists, and Nutritionists at Rajiv Gandhi School of Sports.</p>
                <div className="khelo-india-tag">Khelo India Centres Initiated</div>
              </motion.div>
            </Col>

            {/* 6. INFRASTRUCTURE PIPELINE */}
            <Col lg={12}>
              <motion.div variants={itemVariants} className="bento-card infra-grid-card">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="infra-icon" style={{ color: accentColor }}><GiFactory /></div>
                  <h2 className="mb-0 fw-900">Infrastructure Pipeline (SASCI)</h2>
                </div>
                <Row className="g-3">
                  <Col md={6}>
                    <div className="infra-item">
                      <div className="amount" style={{ color: accentColor }}>₹8.95 Cr</div>
                      <div className="desc fw-bold">Hockey Astro Turf @ IGSC, Uppalam</div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="infra-item accent-border" style={{ borderLeftColor: accentColor }}>
                      <div className="amount" style={{ color: accentColor }}>₹9.50 Cr</div>
                      <div className="desc fw-bold">Synthetic Athletic Track @ Karaikal</div>
                    </div>
                  </Col>
                  <Col md={4}><div className="infra-sub-item">₹3.53 Cr — Indoor Hall (Murungapakkam)</div></Col>
                  <Col md={4}><div className="infra-sub-item">₹3.53 Cr — Indoor Hall (Katterikuppam)</div></Col>
                  <Col md={4}><div className="infra-sub-item">₹3.53 Cr — Indoor Hall (Avvaiyar College)</div></Col>
                </Row>
                <div className="niti-footer mt-4 p-3 rounded bg-light-soft">
                   <Badge bg="dark" className="me-2">NITI AAYOG</Badge> 
                   <span className="small fw-bold">Constituent Playfield Development Plan submitted for sports infrastructure.</span>
                </div>
              </motion.div>
            </Col>

            {/* 7. NCC EXPANSION */}
            <Col lg={12}>
              <motion.div variants={itemVariants} className="bento-card ncc-footer-card bg-navy text-white">
                <Row className="align-items-center p-3">
                  <Col md={2} className="text-center">
                    <GiAchievement style={{ fontSize: '4rem', color: accentColor }} />
                  </Col>
                  <Col md={10}>
                    <h3 className="fw-bold" style={{ color: accentColor }}>NCC Cadet Enrolment Expansion</h3>
                    <p className="desc fw-bold" style={{ color: "#ec7403" }}>NCC cadet’s enrolment expansion has commenced so as to cover all the Govt. School children and to train the newly recruited teachers. NCC Camp site infrastructure plan is initiated for which the PWD is to prepare the sketch, DPAR etc. </p>
                  </Col>
                </Row>
              </motion.div>
            </Col>

          </Row>
        </motion.div>
      </Container>
    </div>
  );
};

export default SDAPPage;