import React from 'react';
import { Container } from 'react-bootstrap';
import bgStadium from '../Images/BG-Image.jpg';

const Hero = () => {
  return (
    <section 
      className="hero-stadium" 
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(${bgStadium})` }}
    >
      <Container>
        <div className="glass-card p-4">
          <div className="d-flex justify-content-between align-items-center mb-3 text-white">
            <h5 className="mb-0 fw-bold">🔔 What's New</h5>
            <button className="btn btn-link text-warning text-decoration-none small fw-bold p-0">View all</button>
          </div>
          <hr className="text-white" />
          <div className="news-feed text-white">
            <div className="mb-4">
              <small className="text-danger fw-bold">● 2 HOURS AGO</small>
              <p className="mt-1 fw-medium">4K Sports is redefining sports infrastructure...</p>
            </div>
            <hr className="opacity-25" />
            <div>
              <small className="text-warning fw-bold">● YESTERDAY</small>
              <p className="mt-1 fw-medium">Training sessions for youth athletes have started...</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;