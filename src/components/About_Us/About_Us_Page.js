import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './About_Us_Page.css'; 

const AboutPage = () => {
  return (
    <div className="about-page-wrapper">
      <Container>
        <Row className="mb-4">
          <Col md={10} lg={8}>
            {/* "text-start" moves the heading to the left */}
            <h1 className="about-heading-minimal">About Us</h1>
            
            <div className="about-text-minimal">
              <p className="about-lead">
                The Directorate of Sports and Youth Affairs, Puducherry, is dedicated 
                to fostering sports excellence and youth development across the region.
              </p>
              <p>
                We strive to create a world-class environment for athletes, providing 
                modern infrastructure, financial support, and specialized training 
                programs to help our youth achieve glory at the National and 
                International levels.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AboutPage;