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
      
      {/* THIS WRAPPER IS THE KEY */}
      <main className="content-wrapper">
        <Hero />
        <AboutUs />
        <Ministry />
        <Events />
        <Services />
        <Infrastructure />
        <PhotoGallery />
      </main>

      <Footer />
      <BackToTop />

      {/* Remove that extra empty div at the bottom as it adds unnecessary height */}
    </div>
  );
}

export default App;