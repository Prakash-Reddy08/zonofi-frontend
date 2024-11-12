import React from 'react';
import './ImagesTab.scss';

const ImagesTab: React.FC = () => {
  return (
    <div className="images-tab">
      <div className="images-header">
        <h3>Product images</h3>
        <p>Click to view the images in the full screen</p>
      </div>

      <div className="product-images">
        <div className="image-card">
          <img 
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600" 
            alt="Product front view" 
          />
          <div className="features">
            <div className="feature">
              <span className="icon">↗</span>
              <span>Free Flow</span>
            </div>
            <div className="feature">
              <span className="icon">🔒</span>
              <span>HIPS Container keeps the Condiment Moisture Free</span>
            </div>
            <div className="feature">
              <span className="icon">👥</span>
              <span>Easy Dispensing</span>
            </div>
          </div>
          <div className="disclaimer">Pictures are for representation purposes only</div>
        </div>

        <div className="image-card">
          <img 
            src="https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600" 
            alt="Product features" 
          />
        </div>
      </div>

      <button className="edit-button">
        <span className="edit-icon">✎</span>
        Edit Product Images
      </button>
    </div>
  );
};

export default ImagesTab;