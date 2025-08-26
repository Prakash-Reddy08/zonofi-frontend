import React, { useState, useEffect, useCallback } from 'react';
import './image-carousel.scss';
import { SVGS } from '../assets';

interface ImageCarouselProps {
  images: string[];
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({ images }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const totalImages = images.length;

  const goToNext = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % totalImages);
  }, [isAnimating, totalImages]);

  const goToPrevious = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + totalImages) % totalImages);
  }, [isAnimating, totalImages]);

  const goToSlide = useCallback(
    (slideIndex: number) => {
      if (isAnimating || slideIndex === currentSlide) return;
      setIsAnimating(true);
      setCurrentSlide(slideIndex);
    },
    [isAnimating, currentSlide]
  );

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  return (
    <div className="image-carousel">
      <div className="carousel-slides">
        <div
          className="carousel-track"
          style={{
            transform: `translateX(-${currentSlide * 100}%)`,
            transition: isAnimating ? 'transform 0.5s ease' : 'none',
          }}
        >
          {images.map((image, index) => (
            <div key={index} className="carousel-slide">
              <img src={image} alt={`slide-${index}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-controls">
        <img
          src={SVGS.ArrowLeft}
          alt=""
          onClick={goToPrevious}
          className="carousel-control"
        />
        <div className="indicators">
          {images.map((_, index) => (
            <div
              key={index}
              onClick={() => goToSlide(index)}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
            />
          ))}
        </div>
        <img
          src={SVGS.ArrowLeft}
          alt=""
          onClick={goToNext}
          className="carousel-control right"
        />
      </div>
    </div>
  );
};
