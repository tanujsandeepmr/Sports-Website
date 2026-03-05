import React, { useState, useEffect } from 'react'; 
import { Navbar, Nav, Container, Offcanvas, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion'; 
import { searchAllPages } from '../Utilities/SearchData';
import '../Styles/Header.css';

const Header = ({ onSearch }) => { 
  // State Management
  const [showNss, setShowNss] = useState(false);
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

  // GOOGLE TRANSLATE LOGIC
  const changeLanguage = (langCode) => {
    const selectElement = document.querySelector('.goog-te-combo');
    if (langCode === 'en') {
      const showOriginal = document.querySelector('.goog-te-banner-frame iframe');
      if (showOriginal) {
        const btn = showOriginal.contentDocument.querySelector(".goog-te-button button");
        if (btn) btn.click();
      }
      if (selectElement) {
        selectElement.value = 'en';
        selectElement.dispatchEvent(new Event('change'));
      }
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      window.location.reload();
    } else {
      if (selectElement) {
        selectElement.value = langCode;
        selectElement.dispatchEvent(new Event('change'));
      } else {
        setTimeout(() => changeLanguage(langCode), 500);
      }
    }
  };

  // LAYOUT FIX FOR TRANSLATE
  useEffect(() => {
    const fixLayout = () => {
      document.documentElement.style.setProperty('margin-top', '0px', 'important');
      document.body.style.setProperty('top', '0px', 'important');
    };
    const observer = new MutationObserver(() => {
      fixLayout();
      const frame = document.querySelector('.goog-te-banner-frame');
      if (frame) frame.style.display = 'none';
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
    fixLayout();
    return () => observer.disconnect();
  }, []);

  // SMART SKIP LOGIC
  const handleSkipToMain = (e) => {
    e.preventDefault();
    const sections = document.querySelectorAll('section, main, .ncc-page, .about-page-wrapper, .awards-page-wrapper');
    const headerOffset = -5; 
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    let targetElement = null;
    for (let section of sections) {
      if (section.offsetTop > currentScroll + headerOffset + 50) {
        targetElement = section;
        break; 
      }
    }
    if (targetElement) {
      window.scrollTo({ top: targetElement.offsetTop - headerOffset, behavior: 'smooth' });
      targetElement.setAttribute('tabindex', '-1');
      targetElement.focus({ preventScroll: true });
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
          let displayTitle = item.title.toLowerCase().includes('dropdown') 
            ? item.id.replace('dropdown', '').replace(/[_-]/g, ' ').trim() 
            : item.title.replace(/[_-]/g, ' ');
          displayTitle = displayTitle.replace(/\b\w/g, l => l.toUpperCase());
          let icon = 'bi-file-earmark-text';
          const id = item.id.toLowerCase();
          if (id.includes('gallery')) icon = 'bi-images';
          if (id.includes('infra')) icon = 'bi-building';
          if (id.includes('event')) icon = 'bi-calendar-event';
          if (id.includes('contact')) icon = 'bi-telephone';
          if (id.includes('award')) icon = 'bi-trophy-fill'; 
          return { ...item, title: displayTitle, icon, uniqueKey: `${item.path}-${item.id}-${index}`, category: item.id === "home" ? "PAGE" : "SECTION" };
        });
      setFilteredSuggestions(resultsWithIcons);
    } else {
      setFilteredSuggestions([]);
    }
  };

  const jumpToSection = (item) => {
    const performScrollAndHighlight = (isSmooth = true, attempts = 0) => {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: isSmooth ? 'smooth' : 'auto', block: 'start' });
        element.classList.add('highlight-section');
        setTimeout(() => element.classList.remove('highlight-section'), 2500);
      } else if (attempts < 15) {
        setTimeout(() => performScrollAndHighlight(isSmooth, attempts + 1), 100);
      }
    };
    if (location.pathname !== item.path) {
      navigate(item.path);
      setTimeout(() => performScrollAndHighlight(false), 150);
    } else {
      performScrollAndHighlight(true);
    }
    setSearchQuery("");
    setIsSearchOpen(false);
  };

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen);
    setSearchQuery("");
  };

  const toggleTheme = (event) => {
    const x = event.clientX;
    const y = event.clientY;
    const performToggle = () => {
      const newTheme = !isDarkMode;
      setIsDarkMode(newTheme);
      document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
    };
    if (!document.startViewTransition) { performToggle(); return; }
    const transition = document.startViewTransition(() => performToggle());
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(150% at ${x}px ${y}px)`] },
        { duration: 500, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
      );
    });
  };

  const adjustFontSize = (delta) => {
    const newSize = Math.min(Math.max(currentFontSize + delta, 12), 24);
    setCurrentFontSize(newSize);
    document.documentElement.style.fontSize = `${newSize}px`;
  };

  const speakPage = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(document.body.innerText);
    utterance.lang = 'en-IN';
    window.speechSynthesis.speak(utterance);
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

  const handleClose = () => { setShowSlider(false); setActiveSlideKey(null); };
  const handleShow = () => setShowSlider(true);
  const toggleSlideKey = (key) => setActiveSlideKey(activeSlideKey === key ? null : key);

  return (
    <header className="sticky-top shadow-sm w-100">
      <div className="top-bar">
        <Container fluid className="px-lg-5 d-flex justify-content-between align-items-center h-100">
          <div className="d-flex align-items-center gap-2">
            <img src="/Assets/Images/Flag_of_India.svg" alt="India Flag" style={{ height: '22px' }} />
            <span className="small fw-bold text-white">Government of India</span>
          </div>

          <div className="d-none d-md-flex align-items-center gap-3">
            <button className="top-bar-btn border-0 bg-transparent text-white small fw-bold" onClick={handleSkipToMain}>
              Skip to Main Content
            </button>

            <div className="d-flex align-items-center gap-2 border-start ps-3">
              <button onClick={speakPage} className="top-bar-btn d-flex align-items-center gap-1 border-0 bg-transparent text-white">
                <i className="bi bi-volume-up-fill fs-5"></i> 
                <span className="small fw-bold">Screen Reader</span>
              </button>
              <button onClick={() => window.speechSynthesis.cancel()} className="btn btn-sm btn-outline-light py-0 px-1 fw-bold" style={{fontSize: '10px', border: '1px solid white'}}>STOP</button>
            </div>
            
            <div className="d-flex align-items-center gap-2 border-start border-white ps-3">
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={() => adjustFontSize(-1)}>A-</button> 
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={() => {setCurrentFontSize(16); document.documentElement.style.fontSize='16px'}}>A</button> 
              <button className="top-bar-btn border-0 bg-transparent text-white fw-bold" onClick={() => adjustFontSize(1)}>A+</button>
            </div>
            
            <div className="d-flex align-items-center px-3 border-start border-white h-100">
              <button onClick={toggleTheme} className="top-bar-btn border-0 bg-transparent text-white d-flex align-items-center justify-content-center p-0">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={isDarkMode ? "moon" : "sun"}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isDarkMode ? <i className="bi bi-moon-stars-fill fs-6"></i> : <i className="bi bi-sun-fill fs-5"></i>}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>

            <div className="d-flex align-items-center ps-3 border-start border-white h-100">
              <NavDropdown 
                title={<span className="small fw-bold text-white d-flex align-items-center"> <i className="bi bi-globe2 me-2 globe-spinning" style={{fontSize: '14px'}}></i> Language <i className="bi bi-caret-down-fill ms-1" style={{fontSize: '10px'}}></i></span>} 
                id="language-selector"
                className="language-nav-dropdown h-100 d-flex align-items-center"
              >
                <NavDropdown.Item onClick={() => changeLanguage('en')}>
                  <span translate="no">English</span> (Default)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('ta')}>
                  <span className="notranslate">தமிழ்</span> (Tamil)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('hi')}>
                  <span className="notranslate">हिन्दी</span> (Hindi)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('ml')}>
                  <span className="notranslate">മലയാളം</span> (Malayalam)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('te')}>
                  <span className="notranslate">తెలుగు</span> (Telugu)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('kn')}>
                  <span className="notranslate">ಕನ್ನಡ</span> (Kannada)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('mr')}>
                  <span className="notranslate">मराठी</span> (Marathi)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('gu')}>
                  <span className="notranslate">ગુજરાતી</span> (Gujarati)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('bn')}>
                  <span className="notranslate">বাংলা</span> (Bengali)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('pa')}>
                  <span className="notranslate">ਪੰਜਾਬੀ</span> (Punjabi)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('fr')}>
                  <span className="notranslate">Français</span> (French)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('es')}>
                  <span className="notranslate">Español</span> (Spanish)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('ko')}>
                  <span className="notranslate">한국어</span> (Korean)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('ja')}>
                  <span className="notranslate">日本語</span> (Japanese)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('de')}>
                  <span className="notranslate">Deutsch</span> (German)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('zh-CN')}>
                  <span className="notranslate">中文</span> (Chinese)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('ar')}>
                  <span className="notranslate">العربية</span> (Arabic)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('it')}>
                  <span className="notranslate">Italiano</span> (Italian)
                </NavDropdown.Item>
              </NavDropdown>
            </div>
          </div>
        </Container>
      </div>

      <Navbar expand="lg" className="py-2 main-navbar-custom bg-white position-relative">
        <Container fluid className="px-lg-5 d-flex justify-content-between align-items-center">
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
            <img src="/Assets/Images/PY-Logo.png" alt="Emblem" style={{ height: '55px' }} />
            <div className="border-start border-secondary mx-3 opacity-50 d-none d-md-block" style={{height: '40px'}}></div>
            <img src="/Assets/Images/Sports-Logo.png" alt="PY Logo" style={{ height: '55px' }} className="me-3" />
            <div className="lh-1 d-none d-sm-block">
              <h6 className="mb-0 fw-bold directorate-title">Directorate of Sports and Youth Affairs</h6>
              <small className="fw-bold directorate-subtitle">Puducherry</small>
            </div>
          </Navbar.Brand>

          <div className="d-flex align-items-center gap-2">
            <div className="d-none d-lg-flex align-items-center gap-0 fw-bold">
              <Nav.Link as={Link} to="/" className="nav-link px-2">Home</Nav.Link>
              
              <NavDropdown title={<span onClick={() => { navigate('/about-us'); handleClose(); }} style={{ cursor: 'pointer' }}> About Us </span>} 
                  show={activeKey === 'about'} 
                  onMouseEnter={() => setActiveKey('about')} 
                  onMouseLeave={() => setActiveKey(null)} 
                  id="about-us-dropdown" 
                  className="hover-dropdown"
                >
                <NavDropdown.Item as={Link} to="/about#introduction">Introduction</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/about#objectives">Objectives</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/mission-vision" onClick={handleClose}>Mission & Vision</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/about#structure">Organisation Structure</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/awards">Awards</NavDropdown.Item> 
              </NavDropdown>

              <NavDropdown title="Services" show={activeKey === 'services'} onMouseEnter={() => setActiveKey('services')} onMouseLeave={() => { setActiveKey(null); setShowNss(false); }} id="services-dropdown" className="hover-dropdown">
                <div className="position-relative" onMouseEnter={() => setShowNss(true)} onMouseLeave={() => setShowNss(false)}>
                  <NavDropdown.Item className="d-flex justify-content-between align-items-center">Youth Services ▸</NavDropdown.Item>
                  {showNss && (
                    <div className="nss-submenu">
                      <div onClick={() => handleSectionClick("nss-overview")}>NSS</div>
                      <div onClick={() => navigate("/ncc-puducherry")}>NCC</div>
                      <div onClick={() => handleSectionClick("nss-volunteers")}>Bharat Scouts & Guides</div>
                    </div>
                  )}
                </div>
              </NavDropdown>

              <NavDropdown 
                title="Schemes" 
                show={activeKey === 'schemes'} 
                onMouseEnter={() => setActiveKey('schemes')} 
                onMouseLeave={() => setActiveKey(null)} 
                id="schemes-dropdown" 
                className="hover-dropdown"
              >
                <NavDropdown.Item onClick={() => handleSectionClick('mission-intl')}>
                  Mission International
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('medals-scheme')}>
                  Medals Scheme
                </NavDropdown.Item>

                {/* --- SPORTS ACADEMIES WITH NESTED SLIDE MENU --- */}
                <div className="nss-has-submenu">
                  <NavDropdown.Item className="d-flex justify-content-between align-items-center">
                    Sports Academies <span style={{ fontSize: '0.7rem' }}>▶</span>
                  </NavDropdown.Item>
                  
                  <div className="nss-submenu">
                    <div onClick={() => handleSectionClick('academy-Excellance')}>Center Of Excellance</div>
                    <div onClick={() => handleSectionClick('academy-Residential')}>Residential Center</div>
                    <div onClick={() => handleSectionClick('academy-Boarding')}>Day Boarding</div>
                    <div onClick={() => handleSectionClick('academy-Khelo')}>Khelo India Centers</div>
                    <div onClick={() => handleSectionClick('academy-Fit')}>Fit India</div>
                  </div>
                </div>
              </NavDropdown>
 
              <Nav.Link onClick={() => navigate('/sdap')} className="nav-link px-2 custom-nav-item">SDAP</Nav.Link>
              <Nav.Link onClick={() => handleSectionClick('yoga')} className="nav-link px-2">Yoga Cell</Nav.Link>
              
              <NavDropdown 
                  title={
                    <span onClick={() => { navigate('/infrastructure'); handleClose(); }} style={{ cursor: 'pointer' }}>
                      Infrastructure
                    </span>
                  } 
                  show={activeKey === 'infra'} 
                  onMouseEnter={() => setActiveKey('infra')} 
                  onMouseLeave={() => setActiveKey(null)} 
                  id="infrastructure-dropdown" 
                  className="hover-dropdown"
                >
                <NavDropdown.Item as={Link} to="/puducherry" onClick={handleClose}>Puducherry</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/karaikal" onClick={handleClose}>Karaikal</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/infrastructure/mahe" onClick={handleClose}>Mahe</NavDropdown.Item>
                <NavDropdown.Item onClick={() => handleSectionClick('yanam')}>Yanam</NavDropdown.Item>
              </NavDropdown>

              <NavDropdown title="Media" show={activeKey === 'media'} onMouseEnter={() => setActiveKey('media')} onMouseLeave={() => setActiveKey(null)} id="media-dropdown" className="hover-dropdown">
                <NavDropdown.Item onClick={() => handleSectionClick('press-release')}>Press Release</NavDropdown.Item>
                <NavDropdown.Item onClick={() => { navigate('/gallery'); handleClose(); }}>Gallery</NavDropdown.Item>
              </NavDropdown>

              <Nav.Link 
                as={Link} 
                to="/events" 
                className="nav-link px-2 d-flex align-items-center gap-1 nav-link-events-featured"
                >Events 
                <span className="events-badge">NEW</span>
                <span className="pulse-dot"></span>
              </Nav.Link>
            </div>

            <div className="d-flex align-items-center gap-2 position-relative">
              <motion.div 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`search-icon-circle ${isSearchOpen ? 'active-search' : ''}`} 
                onClick={handleSearchToggle}
              >
                <i className={`bi ${isSearchOpen ? 'bi-x-lg large-x' : 'bi-search'}`}></i>
              </motion.div>
              
              <div className="menu-circle-icon d-flex align-items-center justify-content-center" onClick={handleShow} style={{cursor: 'pointer'}}>
                <i className="bi bi-grid-fill fs-5"></i>
              </div>

              <AnimatePresence>
                {isSearchOpen && (
                  <motion.div 
                    initial={{ y: 20, opacity: 0, scale: 0.95 }} 
                    animate={{ y: 10, opacity: 1, scale: 1 }} 
                    exit={{ y: 20, opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="compact-search-dropdown"
                  >
                    <div className="search-minimal-input-wrapper">
                      <input 
                        type="text" 
                        placeholder="Type to find content..." 
                        value={searchQuery}
                        onChange={handleInputChange}
                        autoFocus
                      />
                    </div>

                    {searchQuery.length > 0 && (
                      <div className="compact-suggestion-scroll">
                        {filteredSuggestions.length > 0 ? (
                          filteredSuggestions.map((item, i) => (
                            <motion.div 
                                key={item.uniqueKey} 
                                className="fun-search-card" 
                                onClick={() => jumpToSection(item)}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                whileHover={{ x: 5 }}
                            >
                                <div className="card-accent-line"></div>
                                <div className="d-flex align-items-center gap-3 w-100">
                                    <div className="fun-icon-wrapper">
                                        <i className={`bi ${item.icon}`}></i>
                                    </div>
                                    <div className="res-details">
                                        <span className="fun-res-title">{item.title}</span>
                                        <div className="d-flex align-items-center gap-2">
                                            <span className="fun-res-tag">{item.category}</span>
                                            <span className="fun-res-path">in {item.path === '/' ? 'Home' : item.path.substring(1).toUpperCase()}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="fun-go-arrow">
                                    <i className="bi bi-arrow-right-short"></i>
                                </div>
                            </motion.div>
                          ))
                        ) : (
                          <div className="p-4 text-center">
                            <motion.i 
                                animate={{ rotate: [0, 10, -10, 0] }} 
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="bi bi-search-heart d-block fs-3 text-muted mb-2"
                            ></motion.i>
                            <small className="text-muted">No content matches found</small>
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <Offcanvas show={showSlider} onHide={handleClose} placement="end" className="custom-sliding-menu">
            <Offcanvas.Header closeButton className="border-bottom">
              <Offcanvas.Title className="fw-bold text-primary">Directorate of Sports</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="flex-column gap-2 fw-bold slide-menu-nav">
                <Nav.Link as={Link} to="/" onClick={handleClose} className="slide-link">Home</Nav.Link>
                
                <NavDropdown title="Information Hub" id="slide-info" className="slide-link-dropdown" show={activeSlideKey === 'info'} onClick={() => toggleSlideKey('info')}>
                    <NavDropdown.Item onClick={() => handleSectionClick('rti')}>RTI</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('citizen-charter')}>Citizen Charter</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('gov-res')}>Gov Resolution</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/tender" onClick={handleClose}>Tender</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('scholarship')}>Scholarship</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('recruitment')}>Recruitment</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/circulars" onClick={handleClose}>Circular & Notice</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('recruitment')}>Action Plan</NavDropdown.Item>
                </NavDropdown>

                <NavDropdown title="Notification" id="slide-notif" className="slide-link-dropdown" show={activeSlideKey === 'notif'} onClick={() => toggleSlideKey('notif')}>
                    <NavDropdown.Item onClick={() => handleSectionClick('annual-report')}>Annual Report</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('cabinet-decision')}>Cabinet Decision</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('assessment-report')}>Assessment Report</NavDropdown.Item>
                </NavDropdown>

                <NavDropdown title="Media Hub" id="slide-media" className="slide-link-dropdown" show={activeSlideKey === 'media-slide'} onClick={() => toggleSlideKey('media-slide')}>
                    <NavDropdown.Item onClick={() => handleSectionClick('press-release')}>Press Release</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => handleSectionClick('latest-news')}>Latest News</NavDropdown.Item>
                    <NavDropdown.Item onClick={() => { navigate('/gallery'); handleClose(); }}>Gallery</NavDropdown.Item>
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