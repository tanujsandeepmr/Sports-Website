import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';



import { loadSearchIndex } from './components/Utilities/SearchData';

// Layout Components
import Header from './components/Home/Header';
import Footer from './components/Home/Footer';
import BackToTop from './components/Utilities/BackToTop';
import SearchBot from './components/Utilities/ChatBot'; 

// Pages
import Home from './components/Home/Homepage';
import AboutPage from './components/About_Us/About_Us_Page';
import Tender from './components/Tender/Tender';
import AccessibilityStatement from './components/Utilities/AccessibilityStatement';
import CopyrightPolicy from './components/Utilities/CopyrightPolicy'; 
import FAQ from './components/Utilities/FAQ';
import HyperlinkPolicy from './components/Utilities/HyperlinkPolicy';
import PrivacyPolicy from './components/Utilities/PrivacyPolicy';
import TermsOfUse from './components/Utilities/TermsOfUse';
import Disclaimer from './components/Utilities/Disclaimer';
import Circular from './components/Circular/Circular';
import KaraikalInfra from './components/Infrastructure/KaraikalInfra';
import PuducherryInfra from './components/Infrastructure/PuducherryInfra';
import PuducherryInfra1 from './components/Infrastructure/PuducherryInfra1';
import KaraikalStadium from './components/Infrastructure/Karaikal_Stadium_pg';
import MaheInfra from './components/Infrastructure/MaheInfra';
import MaheStadium from './components/Infrastructure/Mahe_Stadium';
import YanamInfra from './components/Infrastructure/YanamInfra';
import YanamStadiumDetails from './components/Infrastructure/Yanam_Stadium';
import NCCPage from './components/NCC/NCC_Page';
import EventsPage from './components/Events/EventsPage';
import SDAPPage from './components/SDAP/SDAP_Page';
import AwardsPage from './components/Awards_Page/Awards_Page';
// import Gallery from './components/Gallery/Gallery';
import InfrastructureHub from './components/Infrastructure/InfrastructureHub';
import MissionVision from './components/About_Us/MissionVision';
import BSGPage from './components/BSG/BSGPage';
import NSSPage from './NSS/NSS';
import YouthHostel from './components/Youth_Hostel/Youth_Hostel';
import AwardHub from './components/Awards_Page/AwardHub';
import CashAwards from './components/Awards_Page/Cash_Award';
import EventsHub from './components/Events/EventsHub';
import TrackEve from './components/Events/TrackEve';
import PressRelease from './components/Press Release/Press_Release';
import Guidelines from './components/Guidelines/Guidelines';
import Notification from './components/Notification/Notification';
import ContactUs from './components/Utilities/ContactUs';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutPage />} /> 
        <Route path="/tender" element={<Tender />} />         
        <Route path="/accessibility-statement" element={<AccessibilityStatement />} /> 
        <Route path="/copyright" element={<CopyrightPolicy />} /> 
        <Route path="/faq" element={<FAQ />} />
        <Route path="/hyperlink-policy" element={<HyperlinkPolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfUse />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/about" element={<Navigate to="/about-us" replace />} />
        <Route path="/circulars" element={<Circular />} />
        <Route path="/infrastructure" element={<InfrastructureHub />} />
        <Route path="/puducherry" element={<PuducherryInfra />} />
        <Route path="/infrastructure/puducherry/:stadiumId" element={<PuducherryInfra1 />} />
        <Route path="/karaikal" element={<KaraikalInfra />} />
        <Route path="/infrastructure/karaikal-stadium" element={<KaraikalStadium />} />
        <Route path="/infrastructure/mahe" element={<MaheInfra />} />
        <Route path="/infrastructure/mahe/:stadiumId" element={<MaheStadium />} />
        <Route path="/infrastructure/yanam" element={<YanamInfra />} />
        <Route path="/infrastructure/yanam/:facilityId" element={<YanamStadiumDetails />} />
        <Route path="/ncc-puducherry" element={<NCCPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/sdap" element={<SDAPPage />} />
        <Route path="/awards" element={<AwardHub />} />
        {/* <Route path="/gallery" element={<Gallery />} /> */}
        <Route path="/mission-vision" element={<MissionVision />} />
        <Route path="/bharat-scouts-guides" element={<BSGPage />} />
        <Route path="/nss-overview" element={<NSSPage />} />
        <Route path="/youth-hostel" element={<YouthHostel />} />
        <Route path="/awards/khelo-india-2026" element={<AwardsPage />} />
        <Route path="/awards/cash-incentives" element={<CashAwards />} />
        <Route path="/events-hub" element={<EventsHub />} />
        <Route path="/events/synthetic-track-inauguration" element={<TrackEve />} />
        <Route path="/press-release" element={<PressRelease />} />
        <Route path="/guidelines" element={<Guidelines />} />
        <Route path="/notification" element={<Notification />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/all-events" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [externalSearch, setExternalSearch] = useState("");

  useEffect(() => {
    loadSearchIndex();
  }, []);

  return (
    <Router>
      <ScrollToTop /> 
      <div className="App">
        <Header onSearch={(term) => setExternalSearch(term)} />
        
        <main className="content-wrapper">
          <AnimatedRoutes />
        </main>

        <Footer />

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