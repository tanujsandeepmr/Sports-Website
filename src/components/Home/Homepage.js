import React from 'react';
// REMOVED: useAutoSearch import (Not needed for build-time indexing)

import Hero from './Hero';
import AboutUs from './AboutUs';
import OurMinistry from './OurMinistry'; 
import Events from './Events';
import Services from './services'; 
import Infrastructure from './Infrastructure';
import PhotoGallery from './PhotoGallery';

const Home = () => {
  // REMOVED: useAutoSearch();
  // The SearchBot now uses searchIndex.json to know what's in these components.

  return (
    <main className="content-wrapper" style={{ display: 'block', minHeight: '100vh' }}>
      <Hero />
      <AboutUs />
      <OurMinistry />
      <Events />
      <Services />
      <Infrastructure />
      <PhotoGallery />
    </main>
  );
};

export default Home;