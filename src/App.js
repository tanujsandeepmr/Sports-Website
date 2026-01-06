import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

// Layout Components
import Header from './components/Home/Header';
import Footer from './components/Home/Footer';
import BackToTop from './components/Utilities/BackToTop';
import SearchBot from './components/Utilities/ChatBot'; 

// Pages
import Home from './components/Home/Homepage';
import AboutPage from './components/About_Us/About_Us_Page';

/**
 * ScrollToTop Utility
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/**
 * AnimatedRoutes Component
 */
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />           
        <Route path="/all-events" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  /**
   * INLINE STYLE FIX:
   * Keeps the background stable and prevents layout collapse.
   */
  const appBackgroundStyle = {
    backgroundImage: "url('/Assets/Images/BG-img.webp')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative'
  };

  return (
    <Router>
      <ScrollToTop /> 

      <div className="App" style={appBackgroundStyle}>
        <Header />
        
        <main className="content-wrapper">
          <AnimatedRoutes />
        </main>

        <Footer />

        {/* UTILITIES: Kept outside main to prevent layout interference */}
        <SearchBot /> 
        <BackToTop />
      </div>
    </Router>
  );
}

export default App;