import React from 'react';
import { Link2, Upload } from 'lucide-react';
import './ImagesTab.scss';
import noProductImage from './no-product-image.png';

interface ProductImagesProps {
  images: any[];
}

const ImagesTab: React.FC<ProductImagesProps> = ({ images }) => {
  const dummyImages = [];
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);

  const emptyStateRender = () => {
    return (
      <div className="empty-state-container">
        <img
          src={noProductImage}
          alt="No images"
          className="empty-state-illustration"
        />
        <h2 className="empty-state-title">No product images yet</h2>
        <p className="empty-state-description">
          Add images to showcase your product and help customers get a better
          look.
        </p>

        <div className="dropdown-wrapper">
          <button
            className="add-image-btn"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <Upload size={18} />
            Add Image
          </button>

          {isDropdownOpen && (
            <div className="dropdown-menu">
              <button className="menu-item">
                <Upload size={18} />
                Upload Image
              </button>
              <button className="menu-item">
                <Link2 size={18} />
                Add Video Link
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="product-images">
      {dummyImages.length === 0 ? emptyStateRender() : null}
    </div>
  );
};

export default ImagesTab;
