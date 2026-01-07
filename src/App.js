import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

// 1. Import the Index Loader from your SearchData utility
import { loadSearchIndex } from './components/Utilities/SearchData';

// Layout Components
import Header from './components/Home/Header';
import Footer from './components/Home/Footer';
import BackToTop from './components/Utilities/BackToTop';
import SearchBot from './components/Utilities/ChatBot'; 

// Pages
import Home from './components/Home/Homepage';
import AboutPage from './components/About_Us/About_Us_Page';

/**
 * ScrollToTop Utility: Ensures the page starts at the top on every route change
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/**
 * AnimatedRoutes Component: Handles page transitions and routing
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
  // STATE BRIDGE: Holds the search term from Header to pass to SearchBot
  const [externalSearch, setExternalSearch] = useState("");

  // 2. PRE-LOAD SEARCH INDEX
  // This fetches searchIndex.json once on startup so the bot is ready immediately
  useEffect(() => {
    loadSearchIndex();
  }, []);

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
        {/* Header updates the bridge state when a user searches */}
        <Header onSearch={(term) => setExternalSearch(term)} />
        
        <main className="content-wrapper">
          <AnimatedRoutes />
        </main>

        <Footer />

        {/* SearchBot watches externalSearch and opens automatically when it changes */}
        <SearchBot 
          externalQuery={externalSearch} 
          resetExternalQuery={() => setExternalSearch("")} 
        /> 
        
        <BackToTop />
      </div>
    </Router>
  );
}

export default App;