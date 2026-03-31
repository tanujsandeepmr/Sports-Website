import React, { useState, useEffect, useRef } from 'react';
import { Container, Button, Modal, Row, Col } from 'react-bootstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import '../Styles/Events.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Events = () => {
  const [showModal, setShowModal] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 } // Triggers when 10% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const eventData = [
  { 
    month: "JAN.", 
    day: "20", 
    title: "Directorate Activity Clippings", 
    desc: "Collection of activities and initiatives conducted by the Directorate promoting sports and youth development." 
  },
  { 
    month: "JAN.", 
    day: "25", 
    title: "SASCI Scheme", 
    desc: "Awareness and activities conducted under the SASCI scheme to promote sports development." 
  },
  { 
    month: "JAN.", 
    day: "26", 
    title: "High Altitude Achievement", 
    desc: "Recognition of a Puducherry mountaineer who summited Mount Elbrus and Mount Kun and received the Excellence Award in Adventure Sports." 
  },
  { 
    month: "FEB.", 
    day: "01", 
    title: "Fit India Sundays on Cycles - Puducherry Inauguration", 
    desc: "Inaugural ceremony marking the start of the Fit India Sundays on Cycles initiative in Puducherry." 
  },
  { 
    month: "FEB.", 
    day: "02", 
    title: "Fit India Sundays on Cycles - Puducherry", 
    desc: "Cycling campaign held in Puducherry promoting the Fit India initiative and healthy living." 
  },
  { 
    month: "FEB.", 
    day: "09", 
    title: "Fit India Sundays on Cycles - Karaikal", 
    desc: "Cycling initiative in Karaikal under the Fit India Movement encouraging community fitness." 
  },
  { 
    month: "FEB.", 
    day: "16", 
    title: "Central Minister & LG Headed Fit India Sundays on Cycles", 
    desc: "Special Fit India cycling rally led by the Central Minister and Lieutenant Governor promoting active lifestyle." 
  },
  { 
    month: "MAR.", 
    day: "08", 
    title: "International Women's Day Celebration - Sundays on Cycles", 
    desc: "Cycling event organized to celebrate International Women's Day promoting fitness and women's participation in sports." 
  },
  { 
    month: "SEP.", 
    day: "29", 
    title: "National Sports Day Prize Distribution", 
    desc: "Prize distribution ceremony recognizing outstanding athletes and contributors in sports." 
  },
  { 
    month: "OCT.", 
    day: "10", 
    title: "Badminton Asia U17 & U15 Junior Championships 2025", 
    desc: "International badminton championship featuring under-17 and under-15 players across Asia." 
  },
  { 
    month: "DEC.", 
    day: "05", 
    title: "ISF U15 World School Volleyball Championship 2025", 
    desc: "International school volleyball championship bringing together young athletes from different countries." 
  }
];
  return (
    <section id="events" className="events-section overflow-hidden" ref={sectionRef}>
      <Container fluid className="px-lg-5">
        
        {/* HEADER BAR - Slides in from LEFT */}
        <div className={`d-flex justify-content-between align-items-center mb-4 reveal-left ${isVisible ? 'active' : ''}`}>
          <div className="d-flex align-items-center">
            <div className="title-line-blue"></div>
            <span className="section-tag ms-3 fw-bold">EVENTS</span>
          </div>
          <Button className="btn-view-all" onClick={() => setShowModal(true)}>
            VIEW ALL
          </Button>
        </div>

        {/* CONTENT & SLIDER - Slides in from RIGHT */}
        <div className={`reveal-right ${isVisible ? 'active' : ''}`}>
          <h1 className="display-5 fw-bold mb-5 events-main-title">
            Current & Upcoming <span className="text-gradient">Events</span>
          </h1>

          <div className="slider-wrapper position-relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              navigation={{ nextEl: '.slider-arrow.right', prevEl: '.slider-arrow.left' }}
              pagination={{ el: '.custom-pagination', clickable: true, renderBullet: (i, className) => `<span class="${className} slider-dot"></span>` }}
              breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
              autoplay={{ delay: 4000 }}
              className="events-swiper"
            >
              {eventData.map((event, index) => (
                <SwiperSlide key={index}>
                  <div className="event-card">
                    <div className="event-date-box d-flex align-items-center">
                      <div className="date-numbers text-center me-3">
                        <div className="event-month">{event.month}</div>
                        <div className="event-day">{event.day}</div>
                      </div>
                      <div className="event-title-side"><h6 className="fw-bold">{event.title}</h6></div>
                    </div>
                    <div className="event-body mt-4"><p className="event-desc">{event.desc}</p></div>
                    <div className="event-card-shape"></div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="slider-arrow left"><i className="bi bi-arrow-left-circle-fill"></i></div>
            <div className="slider-arrow right"><i className="bi bi-arrow-right-circle-fill"></i></div>
            <div className="custom-pagination d-flex justify-content-center mt-5"></div>
          </div>
        </div>
      </Container>

      {/* --- FUN UNIQUE MODAL --- */}
      <Modal 
        show={showModal} 
        onHide={() => setShowModal(false)} 
        size="xl" 
        centered 
        scrollable
        contentClassName="fun-modal-content"
      >
        <Modal.Header closeButton className="fun-modal-header border-0">
          <Modal.Title className="w-100 text-center">
            <small className="text-warning fw-bold letter-spacing-2">EXPLORE CALENDAR</small>
            <h2 className="fw-black text-navy">National Event Gallery</h2>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="fun-modal-body px-4 pb-5">
          <Row className="g-4">
            {eventData.map((event, index) => (
              <Col key={index} lg={4} md={6}>
                <div className={`fun-card color-scheme-${(index % 4) + 1}`}>
                  <div className="fun-card-glass"></div>
                  <div className="fun-date-pill">
                    <span className="m">{event.month}</span>
                    <span className="d">{event.day}</span>
                  </div>
                  <div className="fun-content">
                    <h5 className="fw-bold">{event.title}</h5>
                    <p className="small mb-0 opacity-75">{event.desc}</p>
                  </div>
                  <div className="fun-icon-bg">
                    <i className="bi bi-calendar3"></i>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Modal.Body>
      </Modal>
    </section>
  );
};

export default Events;