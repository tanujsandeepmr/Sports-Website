import React, { useState } from 'react'; 
import { Navbar, Nav, Container, Offcanvas, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion'; 
import indianFlag from './Images/Flag_of_India.svg';
import emblem from './Images/indian_emblem.png';
import pyLogo from './Images/PY-Logo.png';
import '../Styles/Header.css';

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showSlider, setShowSlider] = useState(false);
  const [currentFontSize, setCurrentFontSize] = useState(16);

  const [activeKey, setActiveKey] = useState(null);
  const [activeSlideKey, setActiveSlideKey] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const handleClose = () => {
    setShowSlider(false);
    setActiveSlideKey(null);
  };
  const handleShow = () => setShowSlider(true);

  // --- THEME TOGGLE ---
  const toggleTheme = (event) => {
    const x = event.clientX;
    const y = event.clientY;
    const performToggle = () => {
      const newTheme = !isDarkMode;
      setIsDarkMode(newTheme);
      document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
    };
    if (!document.startViewTransition) {
      performToggle();
      return;
    }
    const transition = document.startViewTransition(() => performToggle());
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(150% at ${x}px ${y}px)`,
          ],
        },
        { duration: 500, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
      );
    });
  };

  const adjustFontSize = (delta) => {
    const newSize = Math.min(Math.max(currentFontSize + delta, 12), 24);
    setCurrentFontSize(newSize);
    document.documentElement.style.fontSize = `${newSize}px`;
  };

  const resetFontSize = () => {
    setCurrentFontSize(16);
    document.documentElement.style.fontSize = '16px';
  };

  const handleSectionClick = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
    handleClose();
  };

  const speakPage = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(document.body.innerText);
    utterance.lang = 'en-IN';
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => window.speechSynthesis.cancel();

  const toggleSlideKey = (key) => {
    setActiveSlideKey(activeSlideKey === key ? null : key);
  };

  return (
    <header className="sticky-top shadow-sm w-100">
      {/* 1. TOP ACCESSIBILITY BAR */}
      <div className="top-bar">
        <Container fluid className="px-lg-5 d-flex justify-content-between align-items-center h-100">
          <div className="d-flex align-items-center gap-2">
            <img src={indianFlag} alt="India Flag" style={{ height: '22px' }} />
            <span className="small fw-bold text-white">Government of India</span>
          </div>

          <div className="d-none d-md-flex align-items-center gap-3">
            <button className="top-bar-btn border-0 bg-transparent text-white small fw-bold">Skip to Main Content</button>
            <div className="d-flex align-items-center gap-2 border-start ps-3">
              <button onClick={speakPage} className="top-bar-btn d-flex align-items-center gap-1 border-0 bg-transparent text-white">
                <i className="bi bi-volume-up-fill fs-5"></i> 
                <span className="small fw-bold">Screen Reader</span>
              </button>
              <button onClick={stopSpeech} className="btn btn-sm btn-outline-light py-0 px-1 fw-bold" style={{fontSize: '10px', border: '1px solid white'}}>STOP</button>
            </div>
            
            <div className="d-flex align-items-center gap-2 border-start border-white ps-3">
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={() => adjustFontSize(-1)}>A-</button> 
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={resetFontSize}>A</button> 
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={() => adjustFontSize(1)}>A+</button>
            </div>
            
            <div className="border-start border-white px-3 h-100 d-flex align-items-center">
              <button onClick={toggleTheme} className="top-bar-btn border-0 bg-transparent text-white d-flex align-items-center">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={isDarkMode ? "moon" : "sun"}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {isDarkMode ? <i className="bi bi-moon-stars-fill fs-6"></i> : <i className="bi bi-sun-fill fs-5"></i>}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>
            <span className="small fw-bold text-white">English ▾</span>
          </div>
        </Container>
      </div>

      {/* 2. MAIN NAVBAR */}
      <Navbar expand="lg" className="py-2 main-navbar-custom bg-white">
        <Container fluid className="px-lg-5 d-flex justify-content-between align-items-center">
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
            <img src={emblem} alt="Emblem" style={{ height: '55px' }} />
            <div className="border-start border-secondary mx-3 opacity-50 d-none d-md-block" style={{height: '40px'}}></div>
            <img src={pyLogo} alt="PY Logo" style={{ height: '55px' }} className="me-3" />
            <div className="lh-1 d-none d-sm-block">
              <h6 className="mb-0 fw-bold directorate-title">Directorate of Sports and Youth Affairs</h6>
              <small className="fw-bold directorate-subtitle">Puducherry</small>
            </div>
          </Navbar.Brand>

          <div className="d-flex align-items-center gap-2">
            <div className="d-none d-lg-flex align-items-center gap-1 fw-bold">
              <Nav.Link as={Link} to="/" className="nav-link px-3">Home</Nav.Link>
              
              <NavDropdown 
                title="About Us" 
                show={activeKey === 'about'}
                onMouseEnter={() => setActiveKey('about')}
                onMouseLeave={() => setActiveKey(null)}
                onClick={() => navigate('/about')}
                id="about-us-dropdown" 
                className="hover-dropdown"
              >
                <NavDropdown.Item as={Link} to="/about#introduction">Introduction</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/about#objectives">Objectives</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/about#mission">Mission & Vision</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/about#structure">Organisation Structure</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/about#achievements">Achievements</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/about#admin">Administrative Setup</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} to="/about#who">Who is Who</NavDropdown.Item>
              </NavDropdown>

              <NavDropdown 
                title="Services" 
                show={activeKey === 'services'}
                onMouseEnter={() => setActiveKey('services')}
                onMouseLeave={() => setActiveKey(null)}
                onClick={() => handleSectionClick('services')}
                id="services-dropdown" 
                className="hover-dropdown"
              >
                <NavDropdown.Item onClick={() => handleSectionClick('puducherry')}>Puducherry</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('karaikal')}>Karaikal</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('mahe')}>Mahe</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('yanam')}>Yanam</NavDropdown.Item>
              </NavDropdown>

              <Nav.Link onClick={() => handleSectionClick('events')} className="nav-link px-3">SDAP</Nav.Link>
              
              <NavDropdown 
                title="Infrastructure" 
                show={activeKey === 'infra'}
                onMouseEnter={() => setActiveKey('infra')}
                onMouseLeave={() => setActiveKey(null)}
                onClick={() => handleSectionClick('infrastructure')}
                id="infrastructure-dropdown" 
                className="hover-dropdown"
              >
                <NavDropdown.Item onClick={() => handleSectionClick('ncc')}>NCC</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('nss')}>NSS</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('css')}>CSS</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('scouts')}>Bharat Scouts & Guides</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('youth-welfare')}>Youth Welfare</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('yoga-cell')}>Yoga Cell</NavDropdown.Item>
              </NavDropdown>
            </div>

            <div className="ms-2 menu-circle-icon d-flex align-items-center justify-content-center" onClick={handleShow} style={{cursor: 'pointer'}}>
              <i className="bi bi-grid-fill fs-5"></i>
            </div>
          </div>

          <Offcanvas show={showSlider} onHide={handleClose} placement="end" className="custom-sliding-menu">
            <Offcanvas.Header closeButton className="border-bottom">
              <Offcanvas.Title className="fw-bold text-primary">Directorate of Sports and Youth Affairs</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="flex-column gap-2 fw-bold slide-menu-nav">
                <h6 className="text-muted small fw-bold text-uppercase px-3 mt-3">Navigation</h6>
                
                {/* MOBILE ONLY: HOME */}
                <Nav.Link as={Link} to="/" onClick={handleClose} className="slide-link d-lg-none">Home</Nav.Link>

                {/* MOBILE ONLY: ABOUT US */}
                <NavDropdown title="About Us" id="slide-about" className="slide-link-dropdown d-lg-none" show={activeSlideKey === 'about'} onClick={() => toggleSlideKey('about')}>
                    <NavDropdown.Item as={Link} to="/about#introduction" onClick={handleClose}>Introduction</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/about#objectives" onClick={handleClose}>Objectives</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/about#mission" onClick={handleClose}>Mission & Vision</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/about#structure" onClick={handleClose}>Organisation Structure</NavDropdown.Item>
                </NavDropdown>

                {/* MOBILE ONLY: SERVICES */}
                <NavDropdown title="Services" id="slide-services" className="slide-link-dropdown d-lg-none" show={activeSlideKey === 'services-mob'} onClick={() => toggleSlideKey('services-mob')}>
                    <NavDropdown.Item onClick={() => handleSectionClick('puducherry')}>Puducherry</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('karaikal')}>Karaikal</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('mahe')}>Mahe</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('yanam')}>Yanam</NavDropdown.Item>
                </NavDropdown>

                {/* SCHEMES (Common) */}
                <NavDropdown title="Schemes" id="slide-schemes" className="slide-link-dropdown" show={activeSlideKey === 'schemes'} onClick={() => toggleSlideKey('schemes')}>
                    <NavDropdown.Item onClick={() => handleSectionClick('mission-intl')}>Mission International</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('medals-scheme')}>Medals Scheme</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('champion-dev')}>Champion Development Scheme</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('state-gov')}>State Government</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('central-gov')}>Central Government</NavDropdown.Item>
                </NavDropdown>

                {/* MOBILE ONLY: SDAP */}
                <Nav.Link onClick={() => handleSectionClick('events')} className="slide-link d-lg-none">SDAP</Nav.Link>

                {/* MOBILE ONLY: INFRASTRUCTURE */}
                <NavDropdown title="Infrastructure" id="slide-infra" className="slide-link-dropdown d-lg-none" show={activeSlideKey === 'infra-mob'} onClick={() => toggleSlideKey('infra-mob')}>
                    <NavDropdown.Item onClick={() => handleSectionClick('ncc')}>NCC</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('nss')}>NSS</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('scouts')}>Bharat Scouts & Guides</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('yoga-cell')}>Yoga Cell</NavDropdown.Item>
                </NavDropdown>

                {/* INFORMATION (Common) */}
                <NavDropdown title="Information" id="slide-info" className="slide-link-dropdown" show={activeSlideKey === 'info'} onClick={() => toggleSlideKey('info')}>
                    <NavDropdown.Item onClick={() => handleSectionClick('rti')}>RTI</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('citizen-charter')}>Citizen Charter</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('gov-res')}>Gov Resolution</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('tender')}>Tender</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('scholarship')}>Scholarship</NavDropdown.Item>
                </NavDropdown>

                {/* MEDIA (Common) */}
                <NavDropdown title="Media" id="slide-media" className="slide-link-dropdown" show={activeSlideKey === 'media'} onClick={() => toggleSlideKey('media')}>
                    <NavDropdown.Item onClick={() => handleSectionClick('press-release')}>Press Release</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('latest-news')}>Latest News</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('annual-program')}>Annual Program</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('gallery')}>Gallery</NavDropdown.Item>
                </NavDropdown>
              </Nav>
            </Offcanvas.Body>
          </Offcanvas>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;