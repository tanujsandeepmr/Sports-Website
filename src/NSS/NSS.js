import React, { useEffect } from 'react';
import { Container, Row, Col, Badge, Table } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
  IoGlobe, IoPeople, IoCash, IoLayers, IoMap, 
  IoConstruct, IoPeopleCircle, IoInformationCircle, IoRibbon 
} from "react-icons/io5";
import './NSS.css';

const NSS1 = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Variables required for the new card
  const accentColor = "#ffc107"; 
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  // Data accurately reflects regional statistics
  const regionalNSS = [
    { region: "PUDUCHERRY", units: 130, schools: 62, colleges: 42, schoolVol: 8175, collegeVol: 5350 },
    { region: "KARAIKAL", units: 31, schools: 18, colleges: 13, schoolVol: 1900, collegeVol: 1150 },
    { region: "MAHE", units: 11, schools: 6, colleges: 5, schoolVol: 525, collegeVol: 400 },
    { region: "YANAM", units: 9, schools: 4, colleges: 2, schoolVol: 500, collegeVol: 400 }
  ];

  // Activities listed in official documentation
  const nssActivities = [
    "Tree Plantation", "Adult Literacy", "Eye & Dental Check up Camp", "Blood Donation", 
    "Medical Camp", "Disaster Management Camp", "Drug Abuse", "Society Outreach Programme", 
    "Dengue Source Reduction", "AIDS Awareness", "Green Skill Development", "Life Skill Programmes",
    "Gender Sensitization", "Music Therapy for Cancer Patients", "Person with Disability",
    "Fit India Programme", "Awareness Rallies", "Election Awareness", "Beach Cleaning",
    "Environment Awareness", "Women Empowerment", "Road Safety Awareness", "Swatchh Bharat Abhiyan",
    "Peti Bacho Peti Padou", "Plastic Free Society", "Ujjwala Yojana", "POCSO Act, 2012",
    "Jal Sakthi Abhiyan", "Awareness on Renewable Energy", "Wall Painting Awareness",
    "Pradhan Mantri Schemes", "Digital Literacy", "Poshan Pakhavada", "Cashless Transaction India"
  ];

  return (
    <div className="nss1-page-wrapper">
      {/* --- HERO SECTION --- */}
      <section className="nss1-hero">
        <Container>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <Badge bg="warning" text="dark" className="px-3 py-2 mb-3 fw-bold shadow-sm">PUDUCHERRY NSS CELL</Badge>
            <h1 className="nss1-main-title">NATIONAL SERVICE SCHEME</h1>
            <h2 className="nss1-motto">"NOT ME BUT YOU"</h2>
            <div className="nss1-title-accent"></div>
          </motion.div>
        </Container>
      </section>

      <Container className="py-5">
        {/* --- LEADERSHIP HIERARCHY --- */}
        <section className="mb-5">
          <div className="section-header-wrap mb-4">
            <IoLayers className="header-icon text-danger" />
            <h3 className="section-title">Leadership & Administration</h3>
          </div>
          
          <Row className="justify-content-center">
            <Col lg={12}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="hierarchy-image-container shadow-lg"
              >
                <img 
                  src="/Assets/Images/nss.png" 
                  alt="NSS Administrative Hierarchy" 
                  className="hierarchy-img" 
                />
                <div className="hierarchy-overlay-hint">Official Administrative Structure</div>
              </motion.div>
            </Col>
          </Row>
        </section>

        {/* --- FUNDING DASHBOARD --- */}
        <Row className="g-4 mb-5">
          <Col lg={6}>
            <div className="fund-card-n1 nss-theme shadow-lg h-100">
              <div className="card-header-n1"><IoGlobe className="me-2" /> NSS - Central Sector</div>
              <div className="p-4">
                <p className="source-label">Funded by: Ministry of Youth Affairs and Sports, New Delhi</p>
                <Table borderless size="sm" className="text-white mb-0">
                  <tbody>
                    <tr><td>Regular Activities (18,400 Vol)</td><td className="text-end">₹73,60,000/-</td></tr>
                    <tr><td>Special Camp (9,200 Vol)</td><td className="text-end">₹64,40,000/-</td></tr>
                    <tr className="border-top fw-bold text-warning"><td>TOTAL AMOUNT</td><td className="text-end">₹1,38,00,000/-</td></tr>
                  </tbody>
                </Table>
              </div>
            </div>
          </Col>
          <Col lg={6}>
            <div className="fund-card-n1 css-theme shadow-lg h-100">
              <div className="card-header-n1"><IoPeople className="me-2" /> CSS - State Sector</div>
              <div className="p-4">
                <p className="source-label">Funded by: Government of Puducherry</p>
                <div className="alert-mini-n1"><IoInformationCircle className="me-1"/> Funds NOT received regularly.</div>
                <Table borderless size="sm" className="text-white mb-0">
                  <tbody>
                    <tr><td>2024 - 2025 Allocation</td><td className="text-end">₹10,00,000/-</td></tr>
                    <tr><td>2023 - 2024 Allocation</td><td className="text-end">₹10,00,000/-</td></tr>
                    <tr><td>2022 - 2023 (Received)</td><td className="text-end">₹9,68,750/-</td></tr>
                  </tbody>
                </Table>
              </div>
            </div>
          </Col>
        </Row>

        {/* --- NSS UNIT STRENGTH TABLE --- */}
        <section className="mb-5">
          <div className="section-header-wrap mb-4">
            <IoMap className="header-icon text-primary" />
            <h3 className="section-title">Units & Volunteers Strength</h3>
          </div>
          <div className="table-container-n1 shadow-sm">
            <Table responsive hover className="mb-0 stats-table-n1">
              <thead>
                <tr>
                  <th>REGION</th>
                  <th>UNITS</th>
                  <th>SCHOOLS</th>
                  <th>COLLEGES</th>
                  <th>SCHOOL VOL.</th>
                  <th>COLLEGE VOL.</th>
                </tr>
              </thead>
              <tbody>
                {regionalNSS.map((stat, i) => (
                  <tr key={i}>
                    <td className="fw-bold">{stat.region}</td>
                    <td>{stat.units}</td>
                    <td>{stat.schools}</td>
                    <td>{stat.colleges}</td>
                    <td>{stat.schoolVol.toLocaleString()}</td>
                    <td>{stat.collegeVol.toLocaleString()}</td>
                  </tr>
                ))}
                <tr className="grand-total-n1">
                  <td>TOTAL</td>
                  <td>181</td>
                  <td>90</td>
                  <td>62</td>
                  <td>11,100</td>
                  <td>7,300</td>
                </tr>
              </tbody>
            </Table>
          </div>
        </section>

        {/* --- VIKSIT BHARATH QUIZ CARD (ADDED HERE) --- */}
        <Row className="mb-5 justify-content-center">
            <Col lg={6} md={8}>
              <motion.div 
                variants={itemVariants} 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bento-card stats-card border-top-gold shadow-lg p-4"
                style={{ 
                    background: '#fff', 
                    borderRadius: '15px', 
                    borderTop: `5px solid ${accentColor}`,
                    color: '#333' 
                }}
              >
                <h3 className="fw-bold mb-3 d-flex align-items-center">
                    <IoRibbon className="me-2" style={{color: accentColor}}/> 
                    Viksit Bharath Quiz
                </h3>
                <div className="stats-row mb-3">
                  <div className="d-flex justify-content-between border-bottom py-2">
                    <span>Puducherry</span>
                    <strong style={{ color: accentColor }}>10,969</strong>
                  </div>
                  <div className="d-flex justify-content-between border-bottom py-2">
                    <span>Karaikal</span>
                    <strong style={{ color: accentColor }}>2,702</strong>
                  </div>
                  <div className="d-flex justify-content-between border-bottom py-2">
                    <span>Mahe</span>
                    <strong style={{ color: accentColor }}>323</strong>
                  </div>
                  <div className="d-flex justify-content-between border-bottom py-2">
                    <span>Yanam</span>
                    <strong style={{ color: accentColor }}>306</strong>
                  </div>
                </div>
                <div className="status-tag fw-bold text-center py-2 bg-light rounded" style={{ borderLeft: `5px solid ${accentColor}` }}>
                  Total: 13,668 Registered
                </div>
              </motion.div>
            </Col>
        </Row>

        {/* --- STAFF & STATUS --- */}
        <Row className="g-4 mb-5">
          <Col md={6}>
            <div className="info-box-n1 shadow-sm h-100">
              <h5 className="box-title"><IoPeopleCircle className="me-2 text-primary" /> Staff Strength</h5>
              <Table size="sm" borderless className="staff-table-n1">
                <thead><tr><th>Post</th><th className="text-center">Total</th><th className="text-center">Filled</th></tr></thead>
                <tbody>
                  <tr><td>State NSS Officer</td><td className="text-center">1</td><td className="text-center">1</td></tr>
                  <tr><td>Statistical Assistant</td><td className="text-center">1</td><td className="text-center">1</td></tr>
                  <tr><td>UDC</td><td className="text-center">1</td><td className="text-center">1</td></tr>
                  <tr className="text-muted"><td>LDC / Peon</td><td className="text-center">2</td><td className="text-center">0</td></tr>
                </tbody>
              </Table>
            </div>
          </Col>
          <Col md={6}>
            <div className="info-box-n1 shadow-sm status-bg h-100">
              <h5 className="box-title"><IoConstruct className="me-2 text-warning" /> Administrative Status</h5>
              <p className="small mb-2">The file related to SNO regular appointment and Cell expenditure issues is currently under process.</p>
              <Badge bg="danger" className="p-2 mb-2">Approval Pending</Badge>
              <p className="tiny-text">Authority: Finance Department of Puducherry.</p>
            </div>
          </Col>
        </Row>

        {/* --- ACTIVITY GRID --- */}
        <section className="mb-5">
          <div className="text-center mb-4">
            <h3 className="section-title">Year-Round NSS Activities</h3>
            <div className="nss1-title-accent mx-auto"></div>
          </div>
          <div className="activity-grid-n1">
            {nssActivities.map((act, i) => (
              <motion.div 
                whileHover={{ scale: 1.05, backgroundColor: 'var(--n1-gold-accent)', color: '#000' }} 
                key={i} 
                className="activity-tag-n1"
              >
                {act}
              </motion.div>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
};

export default NSS1;