import React, { useState } from 'react'; 
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import indianFlag from '../Images/Flag_of_India.svg';
import emblem from '../Images/indian_emblem.png'; 
import pyLogo from '../Images/PY-Logo.png';

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [expanded, setExpanded] = useState(false); // State to handle mobile menu close

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
  };

  // Helper function for Smooth Scrolling and closing the mobile menu
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setExpanded(false); // Automatically close mobile menu on click
  };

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
            <div className="border-start border-white px-3 h-100 d-flex align-items-center">
              <button onClick={toggleTheme} className="top-bar-btn border-0 bg-transparent text-white d-flex align-items-center" style={{ outline: 'none' }}>
                {isDarkMode ? <i className="bi bi-sun-fill fs-5"></i> : <i className="bi bi-moon-stars-fill fs-6"></i>}
              </button>
            </div>
            <span className="small fw-bold text-white">English ▾</span>
          </div>
        </Container>
      </div>

      {/* 2. MAIN BRANDING & NAVIGATION NAVBAR */}
      <Navbar expanded={expanded} expand="lg" className="py-2 main-navbar-custom bg-white">
        <Container fluid className="px-lg-5">
          <Navbar.Brand onClick={() => scrollToSection('home')} style={{cursor: 'pointer'}} className="d-flex align-items-center">
            <div className="d-flex align-items-center justify-content-center" style={{height:'55px', width:'50px'}}>
              <img src={emblem} alt="National Emblem" style={{ height: '100%', width: 'auto', objectFit: 'contain' }} />
            </div>
            <div className="border-start border-secondary mx-3 opacity-50" style={{height: '40px'}}></div>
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

          <Navbar.Toggle aria-controls="main-nav" onClick={() => setExpanded(expanded ? false : "expanded")} />
          
          <Navbar.Collapse id="main-nav" className="justify-content-end">
            <Nav className="gap-2 fw-bold align-items-center">
              {/* MAIN 5 BUTTONS */}
              <Nav.Link onClick={() => scrollToSection('home')}>Home</Nav.Link>
              <Nav.Link onClick={() => scrollToSection('about')}>About Us</Nav.Link>
              <Nav.Link onClick={() => scrollToSection('ministry')}>Our Ministry</Nav.Link>
              <Nav.Link onClick={() => scrollToSection('events')}>Events</Nav.Link>
              <Nav.Link onClick={() => scrollToSection('services')}>Services</Nav.Link>
              
              {/* GRID DROPDOWN MENU - ALL PARTS */}
              {/* GRID DROPDOWN MENU - ALL PARTS */}
              <NavDropdown 
                title={
                <div className="ms-lg-2 menu-circle-icon d-flex align-items-center justify-content-center" 
                style={{width: '40px', height: '40px', borderRadius: '50%', border: '2px solid transparent'}}>
                <i className="bi bi-grid-fill fs-5"></i>
                </div>
              } 
                id="all-sections-dropdown" 
                align="end"
                className="custom-grid-dropdown"
              >
              <NavDropdown.Header className="fw-bold text-primary border-bottom mb-2">
                 Jump to Section
               </NavDropdown.Header>
               <NavDropdown.Item onClick={() => scrollToSection('home')}>Home Banner</NavDropdown.Item>
               <NavDropdown.Item onClick={() => scrollToSection('about')}>About Us</NavDropdown.Item>
               <NavDropdown.Item onClick={() => scrollToSection('ministry')}>Our Ministry</NavDropdown.Item>
               <NavDropdown.Item onClick={() => scrollToSection('events')}>Events Gallery</NavDropdown.Item>
               <NavDropdown.Item onClick={() => scrollToSection('services')}>Services & Programs</NavDropdown.Item>
               <NavDropdown.Divider />
               <NavDropdown.Item onClick={() => scrollToSection('infrastructure')}>Infrastructure</NavDropdown.Item>
               <NavDropdown.Item onClick={() => scrollToSection('gallery')}>Photo Gallery</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;