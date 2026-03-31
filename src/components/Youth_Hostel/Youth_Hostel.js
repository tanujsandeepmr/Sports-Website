import React, { useEffect, useState, useCallback } from 'react'; // Added useState and useCallback
import { Container, Row, Col, Badge, Table } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion'; 
import { 
  IoHome, IoShieldCheckmark, IoPeople, IoCalendar, 
  IoBusiness, IoStar, IoPlanet, IoSchool, IoInformationCircle,
  IoBedOutline, IoPricetagOutline, IoBusOutline, IoImagesOutline,
  IoWaterOutline, IoCloseOutline, IoExpandOutline, IoChevronForwardOutline, IoChevronBackOutline
} from "react-icons/io5";
import './Youth_Hostel.css';

const YouthHostel = () => {
  // State for Lightbox Index tracking
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Data for the Accommodation Charges table
  const accommodationCharges = [
    { type: "Students (Dormitory)", nonAc: "Rs. 200/-", ac: "Rs. 250/-" },
    { type: "Others (Dormitory)", nonAc: "Rs. 300/-", ac: "Rs. 400/-" },
    { type: "Double Bed", nonAc: "Rs. 500/-", ac: "---" },
    { type: "Triple Bed", nonAc: "Rs. 750/-", ac: "Rs. 1000/-" },
    { type: "Double Bed with attached Bathroom", nonAc: "Rs. 1000/-", ac: "Rs. 1250/-" },
    { type: "Conference Hall", nonAc: "Rs. 5000/-", ac: "---" },
  ];

  // Professional Gallery Data
  const galleryImages = [
    { src: "/Assets/Images/yh1.png"},
    { src: "/Assets/Images/yh2.png"},
    { src: "/Assets/Images/yh3.png"},
    { src: "/Assets/Images/yh4.png"},
    { src: "/Assets/Images/yh5.png"},
    { src: "/Assets/Images/yh6.png"}
  ];

  // --- NAVIGATION LOGIC ---

  const showNext = useCallback((e) => {
    e?.stopPropagation();
    setSelectedIdx((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  const showPrev = useCallback((e) => {
    e?.stopPropagation();
    setSelectedIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, [galleryImages.length]);

  // Keyboard Listener for Arrow Keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIdx === null) return;
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'Escape') setSelectedIdx(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx, showNext, showPrev]);

  return (
    <div className="yh-master-wrapper">
      {/* --- HERO SECTION --- */}
      <div className="yh-hero-section">
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Badge className="yh-top-badge mb-3 shadow-sm">ISO CERTIFIED</Badge>
            <h1 className="yh-title">Youth Hostel <span className="gold-text">Puducherry</span></h1>
            <div className="yh-subtitle-accent mb-3 mx-auto"></div>
            <p className="yh-subtitle mx-auto text-white">
              "Home Away from Home" — A premier facility for friendship, recreation, and integration located near the serene beach.
            </p>
          </motion.div>
        </Container>
      </div>

      <Container className="py-5">
        <Row className="g-4">
          <Col lg={12}>
            <div className="d-flex flex-column gap-5">
              
              {/* SECTION 1: HISTORY & PHILOSOPHY */}
              <Row className="g-4">
                <Col md={7}>
                  <div className="yh-content-card shadow-sm border-start-gold h-100">
                    <h5 className="fw-bold text-navy mb-3 d-flex align-items-center">
                      <IoCalendar className="me-2 text-primary"/> Historical Context
                    </h5>
                    <p className="small-text mb-3">
                      The Youth Hostel Scheme was introduced in India in <strong>1849 at Mysore</strong>. Today, Puducherry hosts one of the <strong>73 Youth Hostels</strong> in the country, managed as a <strong>Joint Venture</strong> between the Ministry of Youth Affairs and Sports (GOI) and the Government of Puducherry.
                    </p>
                    <p className="small-text mb-0">
                      Inaugurated on <strong>5th November 1979</strong>, this facility is one of the few in the country to hold an <strong>ISO Certificate</strong> for management excellence.
                    </p>
                  </div>
                </Col>
                <Col md={5}>
                  <div className="yh-content-card shadow-sm h-100">
                    <h5 className="fw-bold text-navy mb-3"><IoPlanet className="me-2 text-primary"/> Principle & Ambience</h5>
                    <p className="small-text mb-3">
                      Based on the principle of community accommodation, reflecting the cultural ethics of Puducherry.
                    </p>
                    <div className="yh-feature-grid">
                      <div className="yh-pill"><IoPeople className="me-1"/> Friendship</div>
                      <div className="yh-pill"><IoStar className="me-1"/> Recreation</div>
                      <div className="yh-pill"><IoSchool className="me-1"/> Education</div>
                      <div className="yh-pill"><IoShieldCheckmark className="me-1"/> Integration</div>
                    </div>
                  </div>
                </Col>
              </Row>

              {/* SECTION 2: FACILITIES & CAPACITY */}
              <div className="yh-content-card shadow-sm border-start-navy">
                <h5 className="fw-bold text-navy mb-4 d-flex align-items-center">
                  <IoBedOutline className="me-2 text-primary"/> Infrastructure & Facilities
                </h5>
                <Row className="g-4">
                  <Col md={6}>
                    <ul className="facilities-detail-list list-unstyled">
                      <li className="d-flex align-items-start gap-3 mb-3">
                        <div className="icon-circle bg-light-primary text-primary"><IoPeople /></div>
                        <div>
                          <strong>Housing Capacity</strong>
                          <p className="small-text text-muted mb-0">Can house up to 76 persons simultaneously.</p>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3 mb-3">
                        <div className="icon-circle bg-light-success text-success"><IoShieldCheckmark /></div>
                        <div>
                          <strong>Dormitory Types</strong>
                          <p className="small-text text-muted mb-0">Two-bed and Fourteen-bed dormitories available.</p>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3">
                        <div className="icon-circle bg-light-info text-info"><IoBusiness /></div>
                        <div>
                          <strong>Events & Meetings</strong>
                          <p className="small-text text-muted mb-0">Professional Conference Hall available for use.</p>
                        </div>
                      </li>
                    </ul>
                  </Col>
                  <Col md={6}>
                    <ul className="facilities-detail-list list-unstyled">
                      <li className="d-flex align-items-start gap-3 mb-3">
                        <div className="icon-circle bg-light-danger text-danger"><IoBusOutline /></div>
                        <div>
                          <strong>Connectivity</strong>
                          <p className="small-text text-muted mb-0">Convenient Government bus facility available for transit.</p>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3 mb-3">
                        <div className="icon-circle bg-light-warning text-warning"><IoWaterOutline /></div>
                        <div>
                          <strong>Location</strong>
                          <p className="small-text text-muted mb-0">Situated near the beach with a serene and peaceful view.</p>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3">
                        <div className="icon-circle bg-light-dark text-dark"><IoSchool /></div>
                        <div>
                          <strong>Eligibility</strong>
                          <p className="small-text text-muted mb-0">Youth up to 35 years and bonafide Indian students.</p>
                        </div>
                      </li>
                    </ul>
                  </Col>
                </Row>
              </div>

              {/* SECTION 3: TARIFF TABLE */}
              <div className="yh-content-card shadow-sm border-start-gold">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="fw-bold text-navy mb-0 d-flex align-items-center">
                    <IoPricetagOutline className="me-2 text-primary"/> Accommodation Charges
                  </h5>
                  <Badge bg="success" className="p-2">Official Rates</Badge>
                </div>
                <div className="table-responsive">
                  <Table bordered hover className="yh-tariff-table align-middle">
                    <thead className="tariff-header text-white">
                      <tr>
                        <th>Accommodation Type</th>
                        <th className="text-center">Non A/C (per head)</th>
                        <th className="text-center">A/C (per head)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accommodationCharges.map((item, idx) => (
                        <tr key={idx}>
                          <td className="fw-bold text-navy">{item.type}</td>
                          <td className="text-center fw-semibold text-primary">{item.nonAc}</td>
                          <td className="text-center fw-semibold text-primary">{item.ac}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
                <div className="booking-notice-box mt-3 p-3 rounded bg-light border">
                  <div className="d-flex gap-2">
                    <IoInformationCircle className="text-primary fs-5 mt-1" />
                    <p className="mb-0 tiny-text italic text-muted">
                      Advance booking is subject to availability. Payment can be made through remittance of tariff via online payment or cash at the facility.
                    </p>
                  </div>
                </div>
              </div>

              {/* SECTION 4: ADMINISTRATION */}
              <div className="yh-content-card shadow-sm border-start-navy">
                <h5 className="fw-bold text-navy mb-3 d-flex align-items-center">
                  <IoBusiness className="me-2 text-primary"/> Management & Status
                </h5>
                <p className="small-text mb-4">
                  Presently administered by the Hostel Management Committee under the Chairmanship of the <strong>Secretary (Sports and Youth Affairs)</strong>, Govt. of Puducherry.
                </p>
                <div className="status-alert-box p-3 rounded">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <div className="pulse-indicator"></div>
                    <span className="tiny-label fw-bold">ADMINISTRATIVE STATUS</span>
                  </div>
                  <p className="mb-0 small-text text-navy fw-medium">
                    At present, there is no regular Manager. Currently, the <strong>District Youth Officer, Mera Yuva Bharat</strong> is holding the additional charge.
                  </p>
                </div>
              </div>

            </div>
          </Col>
        </Row>

        {/* SECTION 5: FULL-WIDTH PHOTO GALLERY WITH ARROW NAV */}
        <section className="mt-5 pt-5 border-top">
          <div className="text-center mb-5">
            <Badge className="yh-top-badge mb-2">VISUAL TOUR</Badge>
            <h2 className="fw-bold text-navy d-flex align-items-center justify-content-center gap-2">
              <IoImagesOutline className="text-primary" /> Facility Gallery
            </h2>
            <div className="yh-subtitle-accent mx-auto mt-2"></div>
          </div>
          <Row className="g-4">
            {galleryImages.map((img, idx) => (
              <Col lg={4} md={6} key={idx}>
                <motion.div 
                  whileHover={{ y: -10, cursor: 'zoom-in' }}
                  className="yh-gallery-item shadow rounded-4 overflow-hidden position-relative"
                  onClick={() => setSelectedIdx(idx)}
                >
                  <div className="gallery-img-container">
                    <img src={img.src} alt={img.title} className="w-100" style={{ height: '260px', objectFit: 'cover' }} />
                    <div className="gallery-overlay-v2 d-flex flex-column align-items-center justify-content-center">
                      <IoExpandOutline className="fs-1 text-white mb-2" />
                      <span className="text-white fw-bold">Click to Expand</span>
                    </div>
                  </div>
                  <div className="p-3 bg-white text-center border-top">
                    <span className="small fw-bold text-navy">{img.title}</span>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </section>
      </Container>

      {/* --- DYNAMIC LIGHTBOX WITH ARROW KEY SUPPORT --- */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="yh-lightbox-overlay"
            onClick={() => setSelectedIdx(null)}
          >
            {/* Navigation Controls */}
            <button className="yh-lb-btn close-btn" onClick={() => setSelectedIdx(null)} aria-label="Close">
              <IoCloseOutline />
            </button>
            <button className="yh-lb-nav-btn left" onClick={showPrev} aria-label="Previous">
              <IoChevronBackOutline />
            </button>
            <button className="yh-lb-nav-btn right" onClick={showNext} aria-label="Next">
              <IoChevronForwardOutline />
            </button>
            
            <motion.div 
              key={selectedIdx}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="yh-lightbox-card"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={galleryImages[selectedIdx].src} alt={galleryImages[selectedIdx].title} className="expanded-img" />
              <div className="yh-lightbox-caption">
                {galleryImages[selectedIdx].title}
                <div className="tiny-text mt-1 opacity-75">{selectedIdx + 1} / {galleryImages.length}</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default YouthHostel;