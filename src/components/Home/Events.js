import React, { useState, useEffect, useRef } from 'react';
import { Container, Button, Modal, Row, Col } from 'react-bootstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import '../Styles/Events.css';

// Import Swiper styles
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
    { month: "JAN.", day: "12", title: "National Youth Day", desc: "Celebrating the birth anniversary of Swami Vivekananda." },
    { month: "JAN.", day: "15", title: "Indian Army Day", desc: "Commemorating Field Marshal K. M. Cariappa taking command." },
    { month: "JAN.", day: "26", title: "Republic Day", desc: "Honoring the date on which the Constitution of India came into effect." },
    { month: "JUNE", day: "21", title: "International Yoga Day", desc: "Global observance to promote health and harmony through Yoga." },
    { month: "JULY", day: "26", title: "Kargil Vijay Diwas", desc: "Honoring our fallen heroes and the success of Operation Vijay." },
    { month: "AUG.", day: "15", title: "Independence Day", desc: "Celebrating India's freedom from British rule in 1947." },
    { month: "AUG.", day: "29", title: "National Sports Day", desc: "Birth anniversary of hockey legend Major Dhyan Chand." },
    { month: "OCT.", day: "02", title: "Gandhi Jayanti", desc: "Birth anniversary of Mahatma Gandhi." },
    { month: "OCT.", day: "31", title: "Rashtriya Ekta Diwas", desc: "National Unity Day celebrating Sardar Vallabhbhai Patel." },
    { month: "NOV.", day: "15", title: "Janjatiya Gaurav Divas", desc: "Commemorating the birth anniversary of Birsa Munda." },
    { month: "NOV.", day: "26", title: "Constitution Day", desc: "Marking the adoption of the Constitution of India." },
    { month: "DEC.", day: "25", title: "Good Governance Day", desc: "Honoring the birth anniversary of Atal Bihari Vajpayee." }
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