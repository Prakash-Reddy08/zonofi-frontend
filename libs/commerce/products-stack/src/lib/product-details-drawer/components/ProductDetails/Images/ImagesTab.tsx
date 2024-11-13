import React, { useState } from 'react';
import './ImagesTab.scss';

const ImagesTab: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageClick = (imageSrc: string) => {
    setSelectedImage(imageSrc);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div className="images-tab">
      <div className="images-header">
        <h3>Product images</h3>
        <p>Click to view the images in the full screen</p>
      </div>

      <div
        className="product-images"
        style={{
          maxHeight: '400px',
          overflowY: 'auto',
          padding: '0.5rem',
        }}
      >
        {[
          'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600',
          'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600',
          'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600',
          'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600',
        ].map((src, index) => (
          <div
            key={index}
            className="image-card"
            onClick={() => handleImageClick(src)}
          >
            <img src={src} alt={`Product view ${index + 1}`} />
          </div>
        ))}
      </div>

      <button className="edit-button">
        <span className="edit-icon">✎</span>
        Edit Product Images
      </button>

      {selectedImage && (
        <div className="image-modal" onClick={handleCloseModal}>
          <div className="modal-content" onClick={handleModalClick}>
            <button className="close-button" onClick={handleCloseModal}>
              ×
            </button>
            <img src={selectedImage} alt="Preview" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ImagesTab;
