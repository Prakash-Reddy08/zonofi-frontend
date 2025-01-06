import React, { useState } from 'react';
import './product-gallery.scss';

interface ProductGalleryProps {
  images: string[];
}

export const ProductGallery = ({ images }: ProductGalleryProps) => {
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <div className="product-gallery">
      <div className="main-image">
        <img src={images[currentImage]} alt="" />
      </div>
      
      <div className="image-dots">
        {images.map((_, index) => (
          <button
            key={index}
            className={`dot ${currentImage === index ? 'active' : ''}`}
            onClick={() => setCurrentImage(index)}
          />
        ))}
      </div>
    </div>
  );
};