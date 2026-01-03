import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion'; // Added for transitions
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

// Layout Components
import Header from './components/Home/Header';
import Footer from './components/Home/Footer';


// Pages
import Home from './components/Home/Homepage';
import AboutPage from './components/About_Us/About_Us_Page';

/**
 * ScrollToTop Utility:
 * Automatically scrolls the window to the top whenever the URL path changes.
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

/**
 * AnimatedRoutes Component:
 * Necessary to use useLocation() inside AnimatePresence.
 */
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Main Landing Page */}
        <Route path="/" element={<Home />} />
        
        {/* Dedicated About Us Page */}
        <Route path="/about" element={<AboutPage />} />           
        
        {/* Fallback for events link */}
        <Route path="/all-events" element={<Home />} />
        
        {/* Redirect any unknown routes to Home */}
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
        <Header />
        
        <main className="content-wrapper">
          <AnimatedRoutes />
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;