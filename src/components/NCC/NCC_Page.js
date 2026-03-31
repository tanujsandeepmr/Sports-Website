import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Row, Col, Table } from 'react-bootstrap';
import { 
  GiRank3, GiEagleHead, GiSailboat, GiShieldReflect, GiMedal,
  GiTargetPoster, GiAirplane, GiAnchor, GiCompass, GiTeamUpgrade
} from "react-icons/gi";
import { FiMaximize2, FiChevronRight } from "react-icons/fi";
import './NCC_Page.css';

const NCCPage = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const checkTheme = () => {
      const theme = document.documentElement.getAttribute('data-theme');
      setIsDarkMode(theme === 'dark');
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const units = [
    { name: "1 (P) Indep Coy NCC", loc: "Puducherry", type: "Army" },
    { name: "2 (P) Indep Coy NCC", loc: "Karaikal", type: "Army" },
    { name: "1 (P) Naval Unit NCC", loc: "Puducherry", type: "Naval" },
    { name: "1 (P) Air Sqn NCC", loc: "Puducherry", type: "Air" },
    { name: "1 (P) Girls Indep Coy NCC", loc: "Puducherry", type: "Girls Wing" },
    { name: "6 (TN) Bn NCC", loc: "Chidambaram", type: "Army" },
    { name: "4 (TN) CTC NCC", loc: "Chidambaram", type: "Army" },
    { name: "5 (TN) Naval Unit NCC", loc: "Cuddalore", type: "Naval" },
  ];

  // Original Highlights
  const highlights = [
    { url: `${process.env.PUBLIC_URL}/Assets/Images/NCC.png`, title: "Group Headquarters Building" },
  ];

  // Professional mapping for the 10 Full-Width Strategic Sections
  const strategicShowcase = [
    { title: "Organizational Framework", icon: <GiTeamUpgrade />, src: "/Assets/Images/ncc_org.png", desc: "Detailed command hierarchy illustrating the integration of Puducherry units within the TN, P&AN Directorate." },
    { title: "Comprehensive Camp Training", icon: <GiAnchor />, src: "/Assets/Images/ncc_camp.png", desc: "Multi-disciplinary training modules encompassing drill, field craft, and essential military life skills." },
    { title: "Tactical Map Reading", icon: <GiCompass />, src: "/Assets/Images/ncc_map.png", desc: "Field exercises in terrain analysis and navigational chart reading for operational preparedness." },
    { title: "Precision Firing & Range Ops", icon: <GiTargetPoster />, src: "/Assets/Images/ncc_firing.png", desc: "Rigorous marksmanship training focusing on weapon safety, posture, and technical accuracy at the range." },
    { title: "Maritime Boat Pulling", icon: <GiSailboat />, src: "/Assets/Images/ncc_boat.png", desc: "High-intensity synchronized boat pulling drills designed to build teamwork and physical resilience on open waters." },
    { title: "Advanced Boat Rigging", icon: <GiAnchor />, src: "/Assets/Images/ncc_rigging.png", desc: "Applied technical skills in marine rigging and vessel maintenance essentials for the naval wing." },   
    { title: "Ship Construction & Modelling", icon: <GiSailboat />, src: "/Assets/Images/ncc_ship.png", desc: "Intricate technical training in building scale naval models, fostering attention to detail and naval architecture." },
    { title: "Advanced Flight Training", icon: <GiAirplane />, src: "/Assets/Images/ncc_air.png", desc: "Cadets undergoing hands-on technical training with microlite aircraft and flight simulation protocols." },
    { title: "Aero Modelling Engineering", icon: <GiAirplane />, src: "/Assets/Images/ncc_aero.png", desc: "Technical workshops focused on scale engineering, aerodynamics, and construction of flying models." },
    { title: "Ocean Sailing Expedition 2025", icon: <GiRank3 />, src: "/Assets/Images/ncc_ocean.png", desc: "Sagar Sangram: A premier naval expedition testing endurance and synchronized maritime operations." }   
  ];

  const accentColor = '#ffb300';

  return (
    <div className="ncc-page-wrapper">
      {/* 1. HERO SECTION */}
      <section className="ncc-hero">
        <div className="hero-overlay"></div>
        <Container className="position-relative">
          <Row className="align-items-center">
            <Col lg={5} className="text-center mb-4 mb-lg-0">
              <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="hero-left-image-container">
                <img src={`${process.env.PUBLIC_URL}/Assets/Images/NCC.png`} alt="NCC Badge" className="hero-left-image" />
                <div className="image-glow" style={{ backgroundColor: accentColor }}></div>
              </motion.div>
            </Col>
            <Col lg={7}>
              <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="hero-right-content">
                <span className="unit-badge" style={{ backgroundColor: accentColor, color: '#000' }}>Group Headquarters</span>
                <h1 className="ncc-main-title text-white">NCC GROUP <span style={{ color: accentColor }}>PUDUCHERRY</span></h1>
                <div className="title-divider" style={{ backgroundColor: accentColor }}></div>
                <p className="hero-tagline text-white">Unity & Discipline | Raised 24 Jan 1964</p>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 2. STATS STRIP */}
      <div className="ncc-stats-bar">
        <Container>
          <Row className="text-center g-4">
            {[{ val: "13,000+", label: "Enrolled Cadets" }, { val: "180+", label: "Institutions" }, { val: "4 Wings", label: "Army, Naval, Air, Girls" }].map((stat, idx) => (
              <Col md={4} key={idx}><motion.div whileHover={{ y: -8 }} className="stat-card shadow-lg"><h3 style={{ color: accentColor }}>{stat.val}</h3><p>{stat.label}</p></motion.div></Col>
            ))}
          </Row>
        </Container>
      </div>

      <Container className="py-5 mt-4">
        {/* 3. HISTORY & WINGS */}
        <Row className="g-5 align-items-center mb-5">
        <Col lg={6}>
          <div className="history-box">
            <h2 className="section-heading">
              Brief <span style={{ color: accentColor }}>History</span>
            </h2>

            <p className="lead-text">
              The NCC Group Puducherry was raised on <b>24 January 1964</b> under the
              aegis of the National Cadet Corps with the objective of organizing and
              administering NCC activities in the Union Territory region.
            </p>

            <p>
              Subsequently, three units from the Tamil Nadu Directorate were grouped
              under this Headquarters to strengthen its organizational structure and
              expand its operational capacity.
            </p>

            <p>
              Over the decades, the Group has undergone significant organizational
              expansion and restructuring. Today, it encompasses all wings of NCC —
              Army, Naval, Air, and Girls Wing — ensuring holistic development
              opportunities for cadets across multiple domains of training.
            </p>

            <p>
              With an enrolled cadet strength of over <b>13,000+ cadets</b> and more
              than <b>180 institutions</b>, the Group plays a pivotal role in youth
              development in the region and works in close coordination with the
              Government of Puducherry.
            </p>

            <div
              className="jurisdiction-card"
              style={{ borderLeftColor: accentColor }}
            >
              <h5 className="fw-bold">Territorial Jurisdiction</h5>
              <p className="mb-0">
                Extends across the Union Territory of Puducherry, including the
                regions of Karaikal, Mahe, and Yanam, along with parts of six
                districts of Tamil Nadu.
              </p>
            </div>
          </div>
        </Col>

        <Col lg={6}>
          <div className="wing-grid">
            <div className="wing-item">
              <GiRank3 /> <span>Army Wing</span>
            </div>
            <div className="wing-item">
              <GiSailboat /> <span>Naval Wing</span>
            </div>
            <div className="wing-item">
              <GiEagleHead /> <span>Air Wing</span>
            </div>
            <div className="wing-item">
              <GiShieldReflect /> <span>Girls Wing</span>
            </div>
          </div>
        </Col>
      </Row>

        {/* 4. DEPLOYMENT DIRECTORY */}
        <div className="unit-directory mb-5 pb-5">
          <h3 className="unit-table-title fw-bold mb-4"><GiMedal className="me-2" style={{ color: accentColor }} /> Deployment Directory</h3>
          <div className="table-responsive custom-table-wrapper shadow-sm">
            <Table hover borderless className="ncc-table align-middle">
              <thead><tr><th>Unit Designation</th><th>Wing Type</th><th>Location</th></tr></thead>
              <tbody>
                {units.map((u, i) => (
                  <tr key={i}>
                    <td className="unit-name-cell">{u.name}</td>
                    <td><span className={`badge-type ${u.type.toLowerCase().split(' ')[0]}`}>{u.type}</span></td>
                    <td className="loc-cell">{u.loc}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </div>

        {/* 5. STRATEGIC SHOWCASE (FULL-VIEW SECTIONS) */}
        <div className="strategic-showcase-container">
          <div className="showcase-header mb-5 text-center">
            <h2 className="section-heading">Operational <span style={{ color: accentColor }}>Showcase</span></h2>
            <p className="mb-0">A deep dive into NCC Puducherry's tactical training and institutional framework.</p>
          </div>

          {strategicShowcase.map((item, idx) => (
            <motion.section 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`showcase-row ${idx % 2 === 1 ? 'reverse' : ''} mb-5`}
            >
              <Row className="g-0 shadow-lg rounded-4 overflow-hidden bg-showcase">
                <Col lg={7} className="showcase-img-col">
                  <div className="full-view-img-wrapper" onClick={() => setSelectedImg(item.src)}>
                    <img src={item.src} alt={item.title} className="showcase-img-main" />
                    <div className="img-expand-hint"><FiMaximize2 /> Click to Expand</div>
                  </div>
                </Col>
                <Col lg={5} className="showcase-text-col d-flex align-items-center">
                  <div className="p-4 p-lg-5">
                    <div className="showcase-icon-box mb-3" style={{ color: accentColor }}>{item.icon}</div>
                    <h3 className="showcase-title mb-3">{item.title}</h3>
                    <div className="accent-divider mb-3" style={{ backgroundColor: accentColor }}></div>
                    <p className="showcase-desc lead-text-small">{item.desc}</p>
                    <div className="strategic-tag mt-4">
                      <FiChevronRight className="me-2" /> Official Training Protocol
                    </div>
                  </div>
                </Col>
              </Row>
            </motion.section>
          ))}
        </div>

        {/* 6. ORIGINAL HIGHLIGHTS (Kept for completeness) */}
        <section className="ncc-highlights-section mt-5 pt-5">
            <div className="mb-5">
              <h2 className="section-heading mb-0">NCC <span>Infrastructure</span></h2>
              <div className="accent-line" style={{ backgroundColor: accentColor }}></div>
            </div>
            <Row className="g-4">
                {highlights.map((img, idx) => (
                    <Col md={4} key={idx}>
                        <motion.div whileHover={{ y: -10 }} className="ncc-highlight-card" onClick={() => setSelectedImg(img.url)}>
                            <div className="highlight-img-wrapper">
                                <img src={img.url} alt={img.title} />
                                <div className="highlight-overlay"><FiMaximize2 /><span>Expand View</span></div>
                            </div>
                            <div className="highlight-info"><h6>{img.title}</h6></div>
                        </motion.div>
                    </Col>
                ))}
            </Row>
        </section>
      </Container>

      {/* LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="ncc-lightbox" onClick={() => setSelectedImg(null)}>
            <motion.div initial={{ scale: 0.8, rotate: -2 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.8 }} className="lightbox-content">
                <img src={selectedImg} alt="Enlarged View" onClick={(e) => e.stopPropagation()} />
                <div className="close-hint">Click anywhere to close</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NCCPage;