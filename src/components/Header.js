import React, { useState } from 'react'; 
import { Navbar, Nav, Container } from 'react-bootstrap';
import indianFlag from '../Images/Flag_of_India.svg';
import emblem from '../Images/indian_emblem.png'; 
import pyLogo from '../Images/PY-Logo.png';

const Header = () => {
  // --- 1. DARK MODE LOGIC ---
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
  };

  // --- 2. FONT RESIZING LOGIC ---
  const setFontSize = (size) => {
    document.documentElement.style.fontSize = size;
  };

  // --- 3. SCREEN READER LOGIC ---
  const speakPage = () => {
    if (!('speechSynthesis' in window)) {
      alert("Sorry, your browser does not support text to speech.");
      return;
    }
    window.speechSynthesis.cancel();
    const textToRead = document.body.innerText;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    const voices = window.speechSynthesis.getVoices();
    utterance.voice = voices[0]; 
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
        {/* Changed to Container fluid with px-lg-5 to spread to edges */}
        <Container fluid className="px-lg-5 d-flex justify-content-between align-items-center h-100">
          <div className="d-flex align-items-center gap-2">
            <img src={indianFlag} alt="India Flag" style={{ height: '22px' }} />
            <span className="small fw-bold text-white">Government of India</span>
          </div>

          <div className="d-none d-md-flex align-items-center gap-3">
            <button className="top-bar-btn border-0 bg-transparent text-white small fw-bold">Skip to Main Content</button>
            
            {/* Screen Reader */}
            <div className="d-flex align-items-center gap-2 border-start ps-3">
              <button 
                onClick={speakPage} 
                className="top-bar-btn d-flex align-items-center gap-1 border-0 bg-transparent text-white"
              >
                <i className="bi bi-volume-up-fill fs-5"></i> 
                <span className="small fw-bold">Screen Reader</span>
              </button>
              <button 
                onClick={stopSpeech} 
                className="btn btn-sm btn-outline-light py-0 px-1 fw-bold" 
                style={{fontSize: '10px', border: '1px solid white'}}
              >
                STOP
              </button>
            </div>

            {/* Font Resize */}
            <div className="d-flex align-items-center gap-2 border-start border-white ps-3">
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={() => setFontSize('14px')}>A-</button> 
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={() => setFontSize('16px')}>A</button> 
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={() => setFontSize('20px')}>A+</button>
            </div>

            {/* DARK MODE TOGGLE */}
            <div className="border-start border-end border-white px-3 h-100 d-flex align-items-center">
                <button 
                    onClick={toggleTheme}
                    className="top-bar-btn border-0 bg-transparent text-white d-flex align-items-center"
                >
                    {isDarkMode ? (
                        <i className="bi bi-sun-fill fs-5"></i>
                    ) : (
                        <i className="bi bi-moon-stars-fill fs-6"></i>
                    )}
                </button>
            </div>
            
            <span className="small fw-bold text-white">English ▾</span>
          </div>
        </Container>
      </div>

      {/* 2. MAIN BRANDING NAVBAR */}
      <Navbar bg="white" expand="lg" className="py-2">
        {/* Changed to Container fluid with px-lg-5 to spread to edges */}
        <Container fluid className="px-lg-5">
          <Navbar.Brand href="#" className="d-flex align-items-center">
            {/* Logo 1: National Emblem */}
            <div className="d-flex align-items-center justify-content-center" style={{height:'55px', width:'50px'}}>
              <img 
                src={emblem} 
                alt="National Emblem" 
                style={{ height: '100%', width: 'auto', objectFit: 'contain' }} 
              />
            </div>

            {/* Vertical Divider */}
            <div className="border-start border-secondary mx-3 opacity-50" style={{height: '40px'}}></div>
            
            {/* Logo 2: Puducherry Logo */}
            <div className="d-flex align-items-center justify-content-center me-3" style={{height:'55px', width:'55px'}}>
              <img 
                src={pyLogo} 
                alt="Puducherry Logo" 
                style={{ height: '100%', width: 'auto', objectFit: 'contain' }} 
              />
            </div>

            <div className="lh-1">
              <h6 className="mb-0 fw-bold text-dark" style={{fontSize: '1.2rem'}}>
                Directorate of Sports and Youth Affairs
              </h6>
              <small className="text-muted fw-bold">Puducherry</small>
            </div>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav" className="justify-content-end">
            <Nav className="gap-3 fw-bold align-items-center">
              <Nav.Link href="#" className="text-primary border-bottom border-primary border-2">Home</Nav.Link>
              <Nav.Link href="#">About Us</Nav.Link>
              <Nav.Link href="#">Services</Nav.Link>
              <Nav.Link href="#">SDAP</Nav.Link>
              <Nav.Link href="#">Infrastructure</Nav.Link>
              <div className="ms-lg-2 border border-2 p-1 rounded-circle d-flex align-items-center justify-content-center" 
                   style={{width: '35px', height: '35px', cursor: 'pointer'}}>
                <span style={{fontSize: '14px'}}>☰</span>
              </div>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;