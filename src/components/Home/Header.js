import React, { useState } from 'react'; 
import { Navbar, Nav, Container, Offcanvas, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion'; 
import { searchAllPages } from '../Utilities/SearchData';
import '../Styles/Header.css';

const Header = ({ onSearch }) => { 
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showSlider, setShowSlider] = useState(false);
  const [currentFontSize, setCurrentFontSize] = useState(16);
  const [activeKey, setActiveKey] = useState(null);
  const [activeSlideKey, setActiveSlideKey] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();

  const handleClose = () => {
    setShowSlider(false);
    setActiveSlideKey(null);
  };
  const handleShow = () => setShowSlider(true);

  // ✅ SMART SKIP LOGIC: With Increased Offset for extra breathing room
  const handleSkipToMain = (e) => {
    e.preventDefault();

    // 1. Target key containers used across your app
    const sections = document.querySelectorAll('section, main, .ncc-page, .about-page-wrapper');
    
    // 2. INCREASED OFFSET: 150px provides about 2 extra lines of space below header
    const headerOffset = -5; 
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    let targetElement = null;

    // 3. Find the next section that is currently below the viewport
    for (let section of sections) {
      const sectionTop = section.offsetTop;
      // Look for a section at least 50px below current scroll line
      if (sectionTop > currentScroll + headerOffset + 50) {
        targetElement = section;
        break; 
      }
    }

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - headerOffset,
        behavior: 'smooth'
      });
      
      targetElement.setAttribute('tabindex', '-1');
      targetElement.focus({ preventScroll: true });
    } else {
      // Fallback: If at bottom, return to the first main content area
      const firstMain = document.querySelector('main');
      window.scrollTo({
        top: firstMain ? firstMain.offsetTop - headerOffset : 0,
        behavior: 'smooth'
      });
    }
  };

  const handleInputChange = async (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim().length > 0) {
      const matches = await searchAllPages(value);
      const resultsWithIcons = matches
        .filter(item => !item.snippet.toLowerCase().includes('dropdown') && !item.snippet.toLowerCase().includes('menu'))
        .map((item, index) => {
          let displayTitle = item.title.toLowerCase();
          if (displayTitle.includes('dropdown')) {
             displayTitle = item.id.replace('dropdown', '').replace(/[_-]/g, ' ').trim();
          } else {
             displayTitle = item.title.replace(/[_-]/g, ' ');
          }
          displayTitle = displayTitle.replace(/\b\w/g, l => l.toUpperCase());
          
          let icon = 'bi-file-earmark-text';
          const id = item.id.toLowerCase();
          if (id.includes('gallery')) icon = 'bi-images';
          if (id.includes('infra')) icon = 'bi-building';
          if (id.includes('event') || id.includes('calendar')) icon = 'bi-calendar-event';
          if (id.includes('contact')) icon = 'bi-telephone';
          
          return { 
            ...item, 
            title: displayTitle, 
            icon, 
            uniqueKey: `${item.path}-${item.id}-${index}`,
            category: item.id === "top" || item.id === "home" ? "PAGE" : "SECTION"
          };
        });
      setFilteredSuggestions(resultsWithIcons);
    } else {
      setFilteredSuggestions([]);
    }
  };

  const jumpToSection = (item) => {
    const appElement = document.querySelector('.App');
    const performScrollAndHighlight = (isSmooth = true, attempts = 0) => {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: isSmooth ? 'smooth' : 'auto', block: 'start' });
        element.classList.add('highlight-section');
        if (appElement) appElement.classList.remove('is-jumping');
        setTimeout(() => element.classList.remove('highlight-section'), 2500);
      } else if (attempts < 15) {
        setTimeout(() => performScrollAndHighlight(isSmooth, attempts + 1), 100);
      } else {
        if (appElement) appElement.classList.remove('is-jumping');
      }
    };

    if (location.pathname !== item.path) {
      if (appElement) appElement.classList.add('is-jumping');
      navigate(item.path);
      setTimeout(() => performScrollAndHighlight(false), 150);
    } else {
      performScrollAndHighlight(true);
    }

    setSearchQuery("");
    setFilteredSuggestions([]);
    setIsSearchOpen(false);
  };

  const executeSearch = (e) => {
    if (e) e.preventDefault();
    if (filteredSuggestions.length > 0) {
      jumpToSection(filteredSuggestions[0]);
    } else if (searchQuery.trim() !== "" && onSearch) {
      onSearch(searchQuery);
      setSearchQuery("");
      setIsSearchOpen(false);
    }
  };

  const handleSearchToggle = () => {
    if (isSearchOpen && searchQuery.trim()) {
      executeSearch();
    } else {
      setIsSearchOpen(!isSearchOpen);
      setFilteredSuggestions([]);
      setSearchQuery("");
    }
  };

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
    if (location.pathname === "/") {
      scrollToSection(id);
    } else {
      navigate("/");
      setTimeout(() => scrollToSection(id), 150);
    }
    handleClose();
  };

  const scrollToSection = (id) => {
    if (id && id !== "top") {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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
      <div className="top-bar">
        <Container fluid className="px-lg-5 d-flex justify-content-between align-items-center h-100">
          <div className="d-flex align-items-center gap-2">
            <img src="/Assets/Images/Flag_of_India.svg" alt="India Flag" style={{ height: '22px' }} />
            <span className="small fw-bold text-white">Government of India</span>
          </div>

          <div className="d-none d-md-flex align-items-center gap-3">
            <button 
              className="top-bar-btn border-0 bg-transparent text-white small fw-bold"
              onClick={handleSkipToMain}
            >
              Skip to Main Con tent
            </button>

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

      <Navbar expand="lg" className="py-2 main-navbar-custom bg-white">
        <Container fluid className="px-lg-5 d-flex justify-content-between align-items-center">
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
            <img src="/Assets/Images/indian_emblem.png" alt="Emblem" style={{ height: '55px' }} />
            <div className="border-start border-secondary mx-3 opacity-50 d-none d-md-block" style={{height: '40px'}}></div>
            <img src="/Assets/Images/PY-Logo.png" alt="PY Logo" style={{ height: '55px' }} className="me-3" />
            <div className="lh-1 d-none d-sm-block">
              <h6 className="mb-0 fw-bold directorate-title">Directorate of Sports and Youth Affairs</h6>
              <small className="fw-bold directorate-subtitle">Puducherry</small>
            </div>
          </Navbar.Brand>

          <div className="d-flex align-items-center gap-2">
            <div className="d-none d-lg-flex align-items-center gap-0 fw-bold">
              <Nav.Link as={Link} to="/" className="nav-link px-2">Home</Nav.Link>
              
              <NavDropdown title="About Us" show={activeKey === 'about'} onMouseEnter={() => setActiveKey('about')} onMouseLeave={() => setActiveKey(null)} onClick={() => navigate('/about')} id="about-us-dropdown" className="hover-dropdown">
                <NavDropdown.Item as={Link} to="/about#introduction">Introduction</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/about#objectives">Objectives</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/about#mission">Mission & Vision</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/about#structure">Organisation Structure</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} to="/about#who">Who is Who</NavDropdown.Item>
              </NavDropdown>

              <NavDropdown title="Services" show={activeKey === 'services'} onMouseEnter={() => setActiveKey('services')} onMouseLeave={() => setActiveKey(null)} id="services-dropdown" className="hover-dropdown">
                <NavDropdown.Item onClick={() => handleSectionClick('ncc')}>NCC</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('nss')}>NSS</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('css')}>CSS</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('scouts')}>Bharat Scouts & Guides</NavDropdown.Item>
              </NavDropdown>

              <NavDropdown title="Schemes" show={activeKey === 'schemes'} onMouseEnter={() => setActiveKey('schemes')} onMouseLeave={() => setActiveKey(null)} id="schemes-dropdown" className="hover-dropdown">
                <NavDropdown.Item onClick={() => handleSectionClick('mission-intl')}>Mission International</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('medals-scheme')}>Medals Scheme</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('champion-dev')}>Champion Development Scheme</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('state-gov')}>State Government</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('central-gov')}>Central Government</NavDropdown.Item>
              </NavDropdown>

              <Nav.Link onClick={() => handleSectionClick('events')} className="nav-link px-2">SDAP</Nav.Link>
              
              <NavDropdown title="Infrastructure" show={activeKey === 'infra'} onMouseEnter={() => setActiveKey('infra')} onMouseLeave={() => setActiveKey(null)} onClick={() => handleSectionClick('infrastructure')} id="infrastructure-dropdown" className="hover-dropdown">
                <NavDropdown.Item onClick={() => handleSectionClick('puducherry')}>Puducherry</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('karaikal')}>Karaikal</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('mahe')}>Mahe</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('yanam')}>Yanam</NavDropdown.Item>
              </NavDropdown>

              <NavDropdown title="Media" show={activeKey === 'media'} onMouseEnter={() => setActiveKey('media')} onMouseLeave={() => setActiveKey(null)} id="media-dropdown" className="hover-dropdown">
                <NavDropdown.Item onClick={() => handleSectionClick('press-release')}>Press Release</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('latest-news')}>Latest News</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('annual-program')}>Annual Program</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('gallery')}>Gallery</NavDropdown.Item>
              </NavDropdown>

              <Nav.Link onClick={() => handleSectionClick('calendar')} className="nav-link px-2 d-flex align-items-center gap-1">
                Events <span className="events-badge">NEW</span>
              </Nav.Link>
            </div>

            <form onSubmit={executeSearch} className={`search-wrapper ${isSearchOpen ? 'open' : ''}`}>
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: '300px', opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "circOut" }}
                    className="position-relative"
                  >
                    <input
                      type="text"
                      className="search-input"
                      placeholder="Jump to content..."
                      value={searchQuery}
                      onChange={handleInputChange}
                      autoFocus
                    />
                    <AnimatePresence>
                      {searchQuery.length > 0 && (
                        <motion.div 
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 15 }}
                          className="custom-recommendation-box"
                        >
                          {filteredSuggestions.length > 0 ? (
                            <div className="rec-scroll-container">
                              {filteredSuggestions.map((item) => (
                                <div 
                                  key={item.uniqueKey} 
                                  className="rec-item d-flex align-items-center justify-content-between"
                                  onClick={() => jumpToSection(item)}
                                >
                                  <div className="d-flex align-items-center gap-3">
                                    <div className="rec-icon-wrapper">
                                      <i className={`bi ${item.icon}`}></i>
                                    </div>
                                    <div className="rec-text-wrapper">
                                      <span className="rec-label">{item.title}</span>
                                      <span className={`rec-type-tag ${item.category.toLowerCase()}`}>
                                        {item.category} — {item.path === '/' ? 'HOME' : item.path.replace('/', '').toUpperCase()}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="rec-go-btn">
                                    <i className="bi bi-arrow-right-short fs-4"></i>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="no-results-fun">
                              <i className="bi bi-search-heart"></i>
                              <p>No content matches found</p>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="search-icon-circle" onClick={handleSearchToggle}>
                {isSearchOpen && searchQuery === "" ? <i className="bi bi-x fs-4"></i> : <i className="bi bi-search"></i>}
              </div>
            </form>

            <div className="menu-circle-icon d-flex align-items-center justify-content-center" onClick={handleShow} style={{cursor: 'pointer'}}>
              <i className="bi bi-grid-fill fs-5"></i>
            </div>
          </div>

          <Offcanvas show={showSlider} onHide={handleClose} placement="end" className="custom-sliding-menu">
            <Offcanvas.Header closeButton className="border-bottom">
              <Offcanvas.Title className="fw-bold text-primary">Directorate of Sports</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="flex-column gap-2 fw-bold slide-menu-nav">
                <div className="d-lg-none">
                  <h6 className="slide-menu-section-title px-3 mt-3">Navigation</h6>
                  <Nav.Link as={Link} to="/" onClick={handleClose} className="slide-link">Home</Nav.Link>
                  
                  <NavDropdown title="About Us" id="slide-about" className="slide-link-dropdown" show={activeSlideKey === 'about-slide'} onClick={() => toggleSlideKey('about-slide')}>
                    <NavDropdown.Item as={Link} to="/about#introduction" onClick={handleClose}>Introduction</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/about#objectives" onClick={handleClose}>Objectives</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/about#mission" onClick={handleClose}>Mission & Vision</NavDropdown.Item>
                  </NavDropdown>

                  <NavDropdown title="Services" id="slide-services" className="slide-link-dropdown" show={activeSlideKey === 'services-slide'} onClick={() => toggleSlideKey('services-slide')}>
                    <NavDropdown.Item onClick={() => handleSectionClick('ncc')}>NCC</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('nss')}>NSS</NavDropdown.Item>
                  </NavDropdown>

                  <NavDropdown title="Infrastructure" id="slide-infra" className="slide-link-dropdown" show={activeSlideKey === 'infra-slide'} onClick={() => toggleSlideKey('infra-slide')}>
                    <NavDropdown.Item onClick={() => handleSectionClick('puducherry')}>Puducherry</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('karaikal')}>Karaikal</NavDropdown.Item>
                  </NavDropdown>

                  <Nav.Link onClick={() => handleSectionClick('calendar')} className="slide-link">
                    Events <span className="events-badge">NEW</span>
                  </Nav.Link>
                  <div className="border-bottom my-3 mx-3 opacity-25"></div>
                </div>

                <h6 className="slide-menu-section-title px-3 mt-3">Information Hub</h6>
                <NavDropdown title="Information" id="slide-info" className="slide-link-dropdown" show={activeSlideKey === 'info'} onClick={() => toggleSlideKey('info')}>
                    <NavDropdown.Item onClick={() => handleSectionClick('rti')}>RTI</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('citizen-charter')}>Citizen Charter</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('gov-res')}>Gov Resolution</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/tender" onClick={() => handleSectionClick('tender')}>Tender</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('scholarship')}>Scholarship</NavDropdown.Item>
                </NavDropdown>
                <Nav.Link onClick={() => handleSectionClick('policy')} className="slide-link">Policy</Nav.Link>
                <Nav.Link onClick={() => handleSectionClick('contacts')} className="slide-link">Contact Us</Nav.Link>
              </Nav>
            </Offcanvas.Body>
          </Offcanvas>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;