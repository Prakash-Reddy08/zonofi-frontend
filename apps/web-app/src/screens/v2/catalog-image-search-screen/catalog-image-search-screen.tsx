import React, { useState } from 'react';
import './catalog-image-search-screen.scss';
import { useNavigate } from 'react-router';
import { WEBROUTES } from '@zonofi/zono-money-helpers';
import { SVGS } from '@zonofi/zono-money-design-system';

export const CatalogImageSearchScreen: React.FC = () => {
  const navigate = useNavigate();

  const [selectedOption, setSelectedOption] = useState(0);

  const onBack = () => {
    navigate(WEBROUTES.CATALOGUE_V2);
  };

  return (
    <div className="catalog-image-search-container">
      <div className="catalog-image-search font-primary">
        <div className="catalog-image-search-header">
          <div className="catalog-image-search-header-btn" onClick={onBack}>
            ZoAi
          </div>
        </div>

        <div className="catalog-image-search-body">
          <img src={SVGS.ImageUploadCharacter} />
          <span>Search with your photos</span>
          <span>Find similar products</span>
          <span className="catalog-image-search-body-upload-btn">
            Upload Photo
          </span>
        </div>

        <div className="catalog-image-search-footer font-primary-semibold">
          <div className="catalog-image-search-footer-option">
            <span>Scan Image</span>
          </div>
          <div className="catalog-image-search-footer-option">
            <span>Upload Image</span>
          </div>
        </div>
      </div>
    </div>
  );
};
