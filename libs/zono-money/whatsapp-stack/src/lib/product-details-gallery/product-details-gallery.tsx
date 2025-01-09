import React, { useState } from 'react';
import './product-details-gallery.scss';
import { SVGS } from '@zonofi/zono-money-design-system';
import { useNavigate } from 'react-router-dom';

interface ProductGalleryProps {
  images: string[];
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ images }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const navigate = useNavigate();

  const getModifiedImageUrl = (url: string) => {
    try {
      const urlObj = new URL(url);
      urlObj.searchParams.set('width', '1024');
      urlObj.searchParams.set('height', '1024');
      return urlObj.toString();
    } catch {
      return url;
    }
  };

  return (
    <div className="product-gallery">
      <div
        onClick={() => {
          navigate(-1);
        }}
        className="back-button"
      >
        <img src={SVGS.LeftArrowBlack} alt="back" />
      </div>
      <div className="main-image">
        <img
          src={getModifiedImageUrl(images[currentImage]) || SVGS.DefaultProduct}
          alt=""
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = SVGS.DefaultProduct;
          }}
        />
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
