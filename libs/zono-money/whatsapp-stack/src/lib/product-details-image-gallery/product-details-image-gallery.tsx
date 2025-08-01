import { PNGS, SVGS } from '@zonofi/zono-money-design-system';
import React, { useState } from 'react';
import './product-details-image-gallery.scss';
interface ProductDetailsImageGalleryProps {
  images: string[];
  setShowImageGallery: React.Dispatch<React.SetStateAction<boolean>>;
}
export const ProductDetailsImageGallery: React.FC<
  ProductDetailsImageGalleryProps
> = ({ images, setShowImageGallery }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchStart(e.touches[0].clientX);
    setTouchEnd(null);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchEnd(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart === null || touchEnd === null) return;

    const distance = touchStart - touchEnd;

    if (distance > minSwipeDistance) {
      setCurrentImage((prev) => (prev + 1) % images.length);
    } else if (distance < -minSwipeDistance) {
      setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
    }

    setTouchStart(null);
    setTouchEnd(null);
  };
  const getModifiedImageUrl = (url: string) => {
    try {
      const urlObj = new URL(url);
      urlObj.searchParams.set('width', '512');
      // urlObj.searchParams.set('height', '512');
      return urlObj.toString();
    } catch {
      return url;
    }
  };
  return (
    <div
      className="product-gallery"
      onClick={() => setShowImageGallery(true)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="product-gallery-images">
        <img
          src={getModifiedImageUrl(images[currentImage]) || SVGS.DefaultProduct}
          alt=""
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = SVGS.DefaultProduct;
          }}
        />
        {/* <img
          src={PNGS.RosePinkImage}
          alt=""
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = SVGS.DefaultProduct;
          }}
        /> */}
      </div>

      <div className="image-dots">
        {images.length > 1 &&
          images.map((_, index) => (
            <button
              key={index}
              className={`dot ${currentImage === index ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImage(index);
              }}
            />
          ))}
      </div>
    </div>
  );
};
