import React from 'react';
import Slider from "react-slick";
import home from '../../Assets/home.png';
import home3 from '../../Assets/home3.png';
import home4 from '../../Assets/home4.png';
import food from '../../Assets/food.png';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import './Slideshow.css';

const Slideshow = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: true
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div className="slide">
          <img src={home} alt="Slide 1" className="slider-image" />
        </div>
        <div className="slide">
          <img src={home3} alt="Slide 2" className="slider-image" />
        </div>
        <div className="slide">
          <img src={home4} alt="Slide 3" className="slider-image" />
        </div>
        <div className="slide">
          <img src={food} alt="Slide 4" className="slider-image" />
        </div>
      </Slider>
    </div>
  );
};

export default Slideshow;
