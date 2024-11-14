import React, { useState } from 'react';
import {
  GripVertical,
  MoreVertical,
  Play,
  Eye,
  RotateCw,
  Trash2,
  Upload,
  Link2,
} from 'lucide-react';
import './ImagesTab.scss';
import noProductImage from './no-product-image.png';

interface ProductImagesProps {
  images: any[];
}

interface MediaItem {
  id: string;
  name: string;
  type: 'image' | 'video';
  size: string;
  url?: string;
  isMain?: boolean;
  source?: string;
}

const ImagesTab: React.FC<ProductImagesProps> = ({ images }) => {
  let dummyImages = [];
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const [showEmptyState, setShowEmptyState] = React.useState(true);

  const [mediaItems] = useState<MediaItem[]>([
    {
      id: '1',
      name: 'Product image 1.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
      isMain: true,
    },
    {
      id: '2',
      name: 'Product image 2.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
    },
    {
      id: '3',
      name: 'Product image 3.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
    },
    {
      id: '4',
      name: 'Product image 4.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
    },
    {
      id: '5',
      name: 'Product image 5.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
    },
    {
      id: '6',
      name: 'Product image 6.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
    },
    {
      id: '7',
      name: 'Product video.mp4',
      type: 'video',
      size: '1.3 MB',
      source:
        'https://www.amazon.in/xyz/1985a93866354ab59d0d1fbdf493967/products',
    },
  ]);

  const [activeMenu, setActiveMenu] = React.useState<string | null>(null);
  const [showAddMediaMenu, setShowAddMediaMenu] = React.useState(false);

  const handleMenuClick = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMenu(activeMenu === id ? null : id);
  };

  const handleClickOutside = () => {
    setActiveMenu(null);
    setShowAddMediaMenu(false);
  };

  React.useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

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
            onClick={() => {
              setShowEmptyState(false);
              setIsDropdownOpen(!isDropdownOpen);
            }}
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
  const renderImages = () => {
    return (
      <div className="image-list">
        <div className="image-list-header">
          <h3>Add, delete, and set main image easily from below</h3>
        </div>

        <div className="media-items">
          {mediaItems.map((item) => (
            <div key={item.id} className="media-item">
              <div className="media-item-drag">
                <GripVertical size={16} />
              </div>

              <div className="media-item-preview">
                {item.type === 'video' ? (
                  <div className="video-preview">
                    <Play size={20} />
                  </div>
                ) : (
                  <img src={item.url} alt={item.name} />
                )}
              </div>

              <div className="media-item-info">
                <div className="media-item-name">
                  {item.name}
                  {item.isMain && (
                    <span className="main-image-badge">Main Image</span>
                  )}
                </div>
                <div className="media-item-meta">
                  {item.type === 'video' ? 'MP4' : 'JPG'} • {item.size}
                  {item.source && (
                    <div className="media-item-source">
                      Source: {item.source}
                    </div>
                  )}
                </div>
              </div>

              <button
                className="media-item-menu"
                onClick={(e) => handleMenuClick(item.id, e)}
              >
                <MoreVertical size={16} />
              </button>

              {activeMenu === item.id && (
                <div
                  className="menu-dropdown"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button className="menu-item">
                    <Eye size={16} />
                    View Image
                  </button>
                  <button className="menu-item">
                    <RotateCw size={16} />
                    Re-upload
                  </button>
                  <button className="menu-item delete">
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="image-list-footer">
          <div className="upload-count">7/7 image uploaded</div>
          <div className="add-media-wrapper">
            <button
              className="add-media-btn"
              onClick={(e) => {
                e.stopPropagation();
                setShowAddMediaMenu(!showAddMediaMenu);
              }}
            >
              <Upload size={16} />
              Add Media
            </button>

            {showAddMediaMenu && (
              <div
                className="add-media-dropdown"
                onClick={(e) => e.stopPropagation()}
              >
                <button className="menu-item">
                  <Upload size={16} />
                  Upload Image
                </button>
                <button className="menu-item">
                  <Link2 size={16} />
                  Add Video Link
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className="product-images">
      {showEmptyState ? emptyStateRender() : renderImages()}
    </div>
  );
};

export default ImagesTab;
