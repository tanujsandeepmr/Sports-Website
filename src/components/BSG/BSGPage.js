import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Table, Badge } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  IoLeaf, IoRibbon, IoPeople, IoLocation, IoShieldCheckmark, 
  IoCompass, IoCalendar, IoTrophy, IoCamera, IoClose, IoArrowBack, IoArrowForward 
} from "react-icons/io5";
import './BSGPage.css';

// --- Counting Animation Component ---
const CountUp = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);
  return <span>{count.toLocaleString()}</span>;
};

const BSGPage = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const scoutLaws = [
    "A Scout/Guide is trustworthy", "A scout/Guide is loyal", 
    "A Scout/Guide is friend to all and brother to every other scout/Guide",
    "A scout/Guide is Courteous", "A Scout/Guide is friend to animals and loves nature", 
    "A Scout/Guide disciplined and helps protect public property",
    "A Scout/Guide is Courageous", "A scout/Guide is thrifty", 
    "A scout/Guide is pure in thought, word and deed"
  ];

  const censusData = [
    { type: "Cubs", units: 12, pdy_g: 120, pdy_a: 48, pdy_p: 72, khi_g: 48, khi_a: 0, khi_p: 0, total: 288 },
    { type: "Scouts", units: 41, pdy_g: 288, pdy_a: 96, pdy_p: 704, khi_g: 32, khi_a: 32, khi_p: 160, total: 1312 },
    { type: "Bulbuls", units: 15, pdy_g: 24, pdy_a: 96, pdy_p: 120, khi_g: 72, khi_a: 0, khi_p: 48, total: 360 },
    { type: "Guides", units: 34, pdy_g: 224, pdy_a: 256, pdy_p: 480, khi_g: 0, khi_a: 0, khi_p: 128, total: 1088 },
    { type: "Scouters", units: 0, pdy_g: 14, pdy_a: 5, pdy_p: 25, khi_g: 3, khi_a: 1, khi_p: 5, total: 53 },
    { type: "Guiders", units: 0, pdy_g: 8, pdy_a: 12, pdy_p: 20, khi_g: 3, khi_a: 0, khi_p: 6, total: 49 },
    { type: "Professional", units: 0, pdy_g: 1, pdy_a: 0, pdy_p: 0, khi_g: 0, khi_a: 0, khi_p: 0, total: 1 },
    { type: "Voluntary Commissioners", units: 0, pdy_g: 3, pdy_a: 0, pdy_p: 0, khi_g: 0, khi_a: 0, khi_p: 0, total: 3 }
  ];

  const highlights = [
    { title: "19th National Jamboree", desc: "19th National Jamboree held at Lucknow 23rd to 29th November 2025.", tag: "Lucknow 2025", img: "/Assets/Images/BSG1.png", scaleClass: "lb-large" },
    { title: "Group Dance Competition", desc: "19th National Jamboree Group Dance Competition our Puducherry Participants.", tag: "Participants", img: "/Assets/Images/BSG2.png", scaleClass: "lb-large" },
    { title: "Patrol Leaders Training", desc: "Patrol Leaders Training during the year 2025-2026.", tag: "Training", img: "/Assets/Images/BSG3.png", scaleClass: "lb-large" },
    // { title: "Best Contingent Award", desc: "Scouts won Best Contingent on August 15th 2025.", tag: "Award", img: "/Assets/Images/BSG4.png", scaleClass: "lb-small" }
  ];

  const nextImg = (e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev + 1) % highlights.length); };
  const prevImg = (e) => { e.stopPropagation(); setLightboxIndex((prev) => (prev - 1 + highlights.length) % highlights.length); };

  return (
    <div className="bsg-master-container">
      {/* --- LIGHTBOX OVERLAY --- */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bsg-lightbox" onClick={() => setLightboxIndex(null)}>
            <button className="lb-close" onClick={() => setLightboxIndex(null)}><IoClose /></button>
            <button className="lb-arrow left" onClick={prevImg}><IoArrowBack /></button>
            <motion.div 
              key={lightboxIndex} 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              className={`lb-content-wrap ${highlights[lightboxIndex].scaleClass}`}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={highlights[lightboxIndex].img} alt={highlights[lightboxIndex].title} className="lb-img" />
              <div className="lb-caption">{highlights[lightboxIndex].title}</div>
            </motion.div>
            <button className="lb-arrow right" onClick={nextImg}><IoArrowForward /></button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. HEADER */}
      <div className="bsg-elevated-header">
        <Container>
          <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="center-logo-top">
            <img src="/Assets/Images/BSGLogo2.png" alt="BSG Logo" className="bsg-circle-logo" />
          </motion.div>
          <div className="title-row-flex d-flex align-items-center justify-content-between">
            <div className="side-illustrator"><img src="/Assets/Images/BSGLogo1.png" alt="Scout Left" className="illustrator-img" /></div>
            <div className="text-center flex-grow-1 mx-md-4">
              <h1 className="bsg-title-text">THE BHARAT SCOUTS AND GUIDES</h1>
              <h2 className="bsg-subtitle-text">PUDUCHERRY</h2>
              <div className="accent-bar"></div>
            </div>
            <div className="side-illustrator"><img src="/Assets/Images/BSGLogo3.png" alt="Scout Right" className="illustrator-img h-flip" /></div>
          </div>
        </Container>
      </div>

      <Container className="py-5">
        {/* 2. DEFINITION, PROMISE & METHODS */}
        <Row className="g-4 mb-5">
          <Col lg={7}>
            <div className="white-glass-card p-4 h-100 shadow-sm">
              <h3 className="section-head-blue"><IoLeaf className="me-2"/>Definition & Purpose</h3>
              <p className="bsg-prose">
                The Bharat Scouts and Guides is a <strong>voluntary, non-political, educational movement</strong> for young people. It follows the principles conceived by <strong>Lord Baden Powell in 1907</strong>. The purpose of the movement is to contribute to the development of young people in achieving their full physical, intellectual, emotional, social and spiritual potentials as individuals, as responsible citizens and as members of the local, National and International communities.
              </p>
              
              <h4 className="mt-4 h6 fw-bold text-navy"><IoShieldCheckmark className="me-2 text-primary"/>Core Principles</h4>
              <ul className="small list-unstyled ps-3 border-start border-3 border-warning mb-4">
                <li><strong>Duty to God:</strong> Adherence to spiritual principles, loyalty to the religion that express them and acceptance of the duties resulting there from.</li>
                <li><strong>Duty to Others:</strong> Loyalty to one’s country in harmony with the promotion of local, National and International peace, understanding, cooperation. Participation in the development of society with recognition and respect for the dignity of one’s fellowmen and for the integrity of the natural world.</li>
                <li><strong>Duty to Self:</strong> Responsibility for the development of one self.</li>
              </ul>

              {/* --- METHODS SECTION --- */}
              <div className="methods-box p-3 rounded-3 mt-4">
                <h4 className="h6 fw-bold text-navy mb-3"><IoCompass className="me-2 text-primary"/>The Scout/Guide Method</h4>
                <p className="small text-muted mb-3">A system of progressive self-education through:</p>
                <Row className="g-3">
                  <Col md={6}>
                    <div className="method-item">
                      <span className="method-bullet">1</span>
                      <div className="method-text">
                        <strong>Promise and Law</strong>
                        <p className="tiny-text mb-0">Commitment to a code of living.</p>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="method-item">
                      <span className="method-bullet">2</span>
                      <div className="method-text">
                        <strong>Learning by Doing</strong>
                        <p className="tiny-text mb-0">Practical skills and active experiences.</p>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="method-item">
                      <span className="method-bullet">3</span>
                      <div className="method-text">
                        <strong>Small Group Membership</strong>
                        <p className="tiny-text mb-0">Training towards self-government and leadership.</p>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="method-item">
                      <span className="method-bullet">4</span>
                      <div className="method-text">
                        <strong>Progressive Programmes</strong>
                        <p className="tiny-text mb-0">Outdoor nature contact and community service.</p>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          </Col>

          <Col lg={5}>
  <div className="parchment-promise p-4 h-100 shadow-sm d-flex flex-column justify-content-between">
    <div className="text-center mb-4">
      <IoRibbon className="scroll-icon text-warning mb-2" size={50} />
      <h4 className="fw-bold border-bottom border-warning pb-2 mx-5">The Scout/Guide Promise</h4>
      <p className="promise-italic px-3 mt-3">
        "On my honour, I promise that I will do my best – To do my duty to God and my country, To help other people and To obey the Scout/Guide Law".
      </p>
    </div>

    <div className="history-section mt-auto pt-3 border-top border-warning">
      <h5 className="h6 fw-bold text-dark mb-2">The Bharat Scouts and Guides, Pondicherry</h5>
      <p className="small lh-base mb-3">
        The Pondicherry State Bharat Scouts and Guides were formed on <strong>14th October 1966</strong> and were affiliated to the Bharat Scouts and Guides of India. It is functioning as one of the important organs of the <strong>Education Department of Pondicherry</strong>.
      </p>
      
      <blockquote className="gandhi-quote py-2 px-3 mb-3">
        <p className="fst-italic mb-1 small">
          "I pray that every home in India may have Children like Scouts and Guides"
        </p>
        <footer className="blockquote-footer text-end mb-0">Mahatma Gandhi</footer>
      </blockquote>

      <div className="postal-hq p-2 rounded-3 bg-white bg-opacity-50 border border-warning border-opacity-50">
        <h6 className="fw-bold small mb-1"><IoLocation className="me-1 text-danger"/> Postal Address:</h6>
        <p className="tiny-text mb-0">
          State Headquarters, V.V.R. Government Higher Secondary School, Lawspet, Puducherry - 605008
        </p>
      </div>
    </div>
  </div>
</Col>
        </Row>

        {/* 3. CENSUS SECTION */}
        <div className="census-wrapper shadow-lg p-4 bg-white rounded-4 border-top-gold mb-5">
          <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-2">
            <div>
              <h3 className="fw-bold text-navy mb-0"><IoCalendar className="me-2 text-primary"/>Membership Census 2025 – 2026</h3>
              <p className="small text-muted mb-0">Total Membership Strength in Puducherry & Karaikal</p>
            </div>
            <Badge bg="primary" className="p-2 px-3 fs-6">Grand Total: <CountUp end={3154} /></Badge>
          </div>
          <div className="table-responsive">
            <Table bordered hover className="census-table-pro text-center align-middle">
              <thead className="pro-thead">
                <tr><th rowSpan="2">Particulars</th><th rowSpan="2">Units</th><th colSpan="3">Puducherry</th><th colSpan="3">Karaikal</th><th rowSpan="2" className="total-col-bg">Total</th></tr>
                <tr className="sub-thead"><th>Govt</th><th>Aided</th><th>Pvt</th><th>Govt</th><th>Aided</th><th>Pvt</th></tr>
              </thead>
              <tbody>
                {censusData.map((row, i) => (
                  <tr key={i}>
                    <td className="fw-bold text-start ps-3">{row.type}</td>
                    <td>{row.units === 0 ? '--' : row.units}</td>
                    <td>{row.pdy_g === 0 ? '--' : <CountUp end={row.pdy_g} />}</td>
                    <td>{row.pdy_a === 0 ? '--' : <CountUp end={row.pdy_a} />}</td>
                    <td>{row.pdy_p === 0 ? '--' : <CountUp end={row.pdy_p} />}</td>
                    <td>{row.khi_g === 0 ? '--' : <CountUp end={row.khi_g} />}</td>
                    <td>{row.khi_a === 0 ? '--' : <CountUp end={row.khi_a} />}</td>
                    <td>{row.khi_p === 0 ? '--' : <CountUp end={row.khi_p} />}</td>
                    <td className="total-col-bg fw-bold"><CountUp end={row.total} /></td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </div>

        {/* 4. HONEYCOMB LAWS */}
        <div className="text-center mb-5"><Badge bg="warning" text="dark" className="mb-2">THE COMPASS</Badge><h2 className="fw-bold text-navy">The 9 Laws of Scouting</h2></div>
        <div className="honeycomb-grid mb-5">
          {scoutLaws.map((law, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="hex-cell">
              <div className="hex-content"><span className="hex-num">{i + 1}</span><p className="small mb-0 fw-bold">{law}</p></div>
            </motion.div>
          ))}
        </div>

        {/* 5. ADMINISTRATIVE INFO */}
        <Row className="g-4 mb-5">
          <Col md={4}><div className="white-glass-card p-4 h-100 shadow-sm border-start-gold"><h4 className="fw-bold text-navy mb-3"><IoPeople className="me-2"/>Staff Strength</h4><ul className="small lh-lg list-unstyled"><li><strong>SOC:</strong> Spared from Education Dept</li><li><strong>MTS(G):</strong> 01 | <strong>Daily Rated:</strong> 01 (Vacant)</li></ul></div></Col>
          <Col md={4}><div className="white-glass-card p-4 h-100 shadow-sm border-start-gold"><h4 className="fw-bold text-navy mb-3"><IoLocation className="me-2"/>Headquarters</h4><address className="small lh-lg">V.V.R. Govt School, Lawspet, Puducherry - 605008</address></div></Col>
          <Col md={4}><div className="white-glass-card p-4 h-100 shadow-sm border-start-gold"><h4 className="fw-bold text-navy mb-3"><IoTrophy className="me-2"/>Achievements</h4><ul className="small lh-lg list-unstyled"><li>19th Nat. Jamboree, Lucknow</li><li>Best Contingent, Aug 15th 2025</li></ul></div></Col>
        </Row>

        {/* 6. RECENT HIGHLIGHTS / GALLERY */}
        <div className="text-center mb-5"><Badge bg="primary" className="mb-2 px-3">MILESTONES</Badge><h2 className="fw-bold text-navy"><IoCamera className="me-2 text-primary"/> Recent Highlights</h2></div>
        <Row className="g-4">
          {highlights.map((item, i) => (
            <Col md={4} key={i}>
              <motion.div whileHover={{ y: -10 }} className="highlight-card shadow-sm h-100" onClick={() => setLightboxIndex(i)} style={{ cursor: 'zoom-in' }}>
                <div className="highlight-img-container"><img src={item.img} alt={item.title} className="img-fluid" /><Badge className="highlight-tag">{item.tag}</Badge></div>
                <div className="p-3"><h5 className="fw-bold text-navy mb-1">{item.title}</h5><p className="small text-muted mb-0">{item.desc}</p></div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default BSGPage;