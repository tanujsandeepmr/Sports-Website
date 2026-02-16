import React from 'react';
import Hero from './Hero';
import AboutUs from './AboutUs';
import OurMinistry from './OurMinistry'; 
import Events from './Events';
import Services from './services'; 
import StatsCounter from "./StatsCounter";
import Infrastructure from './Infrastructure';
import PhotoGallery from './PhotoGallery';

const Home = () => {

  return (
    <main className="content-wrapper" style={{ display: 'block', minHeight: '100vh' }}>
      <Hero />
      <AboutUs />
      <OurMinistry />
      <Events />
      <Services />
      <StatsCounter />
      <Infrastructure />
      <PhotoGallery />
    </main>
  );
};

export default Home;