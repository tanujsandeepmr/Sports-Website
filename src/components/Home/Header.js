import React, { useState } from 'react'; 
import { Navbar, Nav, Container, Offcanvas } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion'; // Added for icon morphing
import indianFlag from './Images/Flag_of_India.svg';
import emblem from './Images/indian_emblem.png';
import pyLogo from './Images/PY-Logo.png';
import '../Styles/Header.css';

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showSlider, setShowSlider] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleClose = () => setShowSlider(false);
  const handleShow = () => setShowSlider(true);

  // --- THEME TOGGLE WITH CIRCLE CLIP MASK ---
  const toggleTheme = (event) => {
    const x = event.clientX;
    const y = event.clientY;

    const performToggle = () => {
      const newTheme = !isDarkMode;
      setIsDarkMode(newTheme);
      document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
    };

    // Fallback for browsers that don't support View Transition API
    if (!document.startViewTransition) {
      performToggle();
      return;
    }

    // Start the View Transition
    const transition = document.startViewTransition(() => performToggle());

    // Create the circle expansion animation
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(150% at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: 'ease-in-out',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };

  // --- NAVIGATION LOGIC ---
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

  // --- ACCESSIBILITY FUNCTIONS ---
  const setFontSize = (size) => {
    document.documentElement.style.fontSize = size;
  };

  const speakPage = () => {
    if (!('speechSynthesis' in window)) {
      alert("Sorry, your browser does not support text to speech.");
      return;
    }
    window.speechSynthesis.cancel();
    const textToRead = document.body.innerText;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'en-IN';
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => {
    window.speechSynthesis.cancel();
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
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={() => setFontSize('14px')}>A-</button> 
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={() => setFontSize('16px')}>A</button> 
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={() => setFontSize('20px')}>A+</button>
            </div>
            
            {/* THEME TOGGLE WITH SVG MORPHING */}
            <div className="border-start border-white px-3 h-100 d-flex align-items-center">
              <button onClick={toggleTheme} className="top-bar-btn border-0 bg-transparent text-white d-flex align-items-center" style={{ outline: 'none', width: '30px', overflow: 'hidden' }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={isDarkMode ? "moon" : "sun"}
                    initial={{ y: -20, opacity: 0, rotate: -90 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 20, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {isDarkMode ? (
                      <i className="bi bi-moon-stars-fill fs-6"></i>
                    ) : (
                      <i className="bi bi-sun-fill fs-5"></i>
                    )}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>
            <span className="small fw-bold text-white">English ▾</span>
          </div>
        </Container>
      </div>

      {/* 2. MAIN BRANDING & NAVIGATION NAVBAR */}
      <Navbar expand="lg" className="py-2 main-navbar-custom bg-white">
        <Container fluid className="px-lg-5 d-flex justify-content-between align-items-center">
          
          {/* LEFT: Branding Group */}
          <div className="d-flex align-items-center">
            <Navbar.Brand as={Link} to="/" className="d-flex align-items-center me-0">
              <div className="d-flex align-items-center justify-content-center" style={{height:'55px', width:'50px'}}>
                <img src={emblem} alt="National Emblem" style={{ height: '100%', width: 'auto', objectFit: 'contain' }} />
              </div>
              <div className="border-start border-secondary mx-3 opacity-50 d-none d-md-block" style={{height: '40px'}}></div>
              <div className="d-flex align-items-center justify-content-center me-3" style={{height:'55px', width:'55px'}}>
                <img src={pyLogo} alt="Puducherry Logo" style={{ height: '100%', width: 'auto', objectFit: 'contain' }} />
              </div>
              <div className="lh-1 d-none d-sm-block">
                <h6 className="mb-0 fw-bold directorate-title" style={{fontSize: '1.2rem'}}>
                  Directorate of Sports and Youth Affairs
                </h6>
                <small className="fw-bold directorate-subtitle">Puducherry</small>
              </div>
            </Navbar.Brand>
          </div>

          {/* RIGHT: Desktop Nav */}
          <div className="d-flex align-items-center gap-2">
            <div className="d-none d-lg-flex align-items-center gap-1 fw-bold">
              <Nav.Link as={Link} to="/" className="nav-link px-3">Home</Nav.Link>
              <Nav.Link as={Link} to="/about" className="nav-link px-3">About Us</Nav.Link>
              <Nav.Link onClick={() => handleSectionClick('services')} className="nav-link px-3">Services</Nav.Link>
              <Nav.Link onClick={() => handleSectionClick('events')} className="nav-link px-3">SDAP</Nav.Link>
              <Nav.Link onClick={() => handleSectionClick('infrastructure')} className="nav-link px-3">Infrastructure</Nav.Link>
            </div>

            {/* THE MENU ICON (Grid Icon) */}
            <div 
              className="ms-2 menu-circle-icon d-flex align-items-center justify-content-center" 
              onClick={handleShow}
              style={{cursor: 'pointer'}}
            >
              <i className="bi bi-grid-fill fs-5"></i>
            </div>
          </div>

          {/* SIDE SLIDING MENU (OFFCANVAS) */}
          <Offcanvas
            show={showSlider}
            onHide={handleClose}
            placement="end"            
            className="custom-sliding-menu"
          >
            <Offcanvas.Header closeButton className="border-bottom">
              <Offcanvas.Title className="fw-bold text-primary">Directorate of Sports and Youth Affairs</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="flex-column gap-2 fw-bold slide-menu-nav">
                <h6 className="text-muted small fw-bold text-uppercase px-3 mt-3">Navigation</h6>
                <Nav.Link as={Link} to="/" onClick={handleClose}>Home</Nav.Link>
                <Nav.Link as={Link} to="/about" onClick={handleClose}>About Us</Nav.Link>
                <Nav.Link onClick={() => handleSectionClick('ministry')}>Our Ministry</Nav.Link>
                <Nav.Link onClick={() => handleSectionClick('events')}>Events</Nav.Link>
                <Nav.Link onClick={() => handleSectionClick('services')}>Services</Nav.Link>
                <Nav.Link onClick={() => handleSectionClick('infrastructure')}>Infrastructure</Nav.Link>
                <Nav.Link onClick={() => handleSectionClick('gallery')}>Photo Gallery</Nav.Link>
              </Nav>
            </Offcanvas.Body>
          </Offcanvas>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;