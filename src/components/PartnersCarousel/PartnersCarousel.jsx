import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./PartnersCarousel.css";

const logos = [
  { src: "/Assets/Images/makeinindia.jpeg", alt: "Make in India" },
  { src: "/Assets/Images/india.gov.in.png", alt: "India.gov.in" },
  { src: "/Assets/Images/NIC.png", alt: "NIC" },
  { src: "/Assets/Images/minisofelec.jpeg", alt: "MeitY" },
  { src: "/Assets/Images/G2O.png", alt: "G20 India" },
];

const PartnersCarousel = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="partners-carousel-wrapper">
      <div className="partners-carousel">
        <Slider {...settings}>
          {logos.map((logo, index) => (
            <div key={index} className="logo-slide">
              <img src={logo.src} alt={logo.alt} className="logo-img" />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default PartnersCarousel;