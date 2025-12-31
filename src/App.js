import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';



// Ensure there is no extra "/Components" in the middle of the path
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Ministry from './components/OurMinistry';
import Events from './components/Events';
import Services from './components/services';
import Infrastructure from './components/Infrastructure';
import PhotoGallery from './components/PhotoGallery';
import Footer from './components/Footer';
import BackToTop from './components/Backtotop';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <AboutUs />
      <Ministry />
      <Events />
      <Services />
      <Infrastructure />
      <PhotoGallery />
      <Footer />
      <BackToTop />

      {/* As we build more sections (About, Ministry), we just add them here */}
      <div className="py-5 text-center text-muted">
      </div>
    </div>
  );
}

export default App;