import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

// Layout Components
import Header from './components/Home/Header';
import Footer from './components/Home/Footer';
import ScrollProgress from './components/Utilities/ScrollProgress';
import BackToTop from './components/Utilities/BackToTop';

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
  return (
    <Router>
      <ScrollToTop /> 

      <div className="App">
        {/* 2. Place it here so it stays fixed above the Header */}
        <ScrollProgress /> 

        <Header />
        
        <main className="content-wrapper">
          <AnimatedRoutes />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </Router>
  );
}

export default App;