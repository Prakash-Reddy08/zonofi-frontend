import React from 'react';
import './catalog-image-search-screen.scss';
import { SVGS } from '@zonofi/zono-money-design-system';
import { useCatalogImageSearchScreen } from './useCatalogImageSearchScreen';
import {
  CatalogImageSearchFooter,
  CatalogImageSearchUpload,
} from '@zonofi/zono-money-whatsapp-stack';

export const CatalogImageSearchScreen: React.FC = () => {
  const {
    onBack,
    uploadedFile,
    uploadedImage,
    onOpenUpload,
    selectedOption,
    setSelectedOption,
    parseFileAPIResponse,
  } = useCatalogImageSearchScreen();

  return (
    <div className="catalog-image-search-container">
      <div className="catalog-image-search font-primary">
        <div className="catalog-image-search-header">
          <div
            className="catalog-image-search-header-btn font-primary-semibold"
            onClick={onBack}
          >
            <img height={15} width={15} src={SVGS.LeftArrowBlack} />
            ZoAi
          </div>
        </div>

        <div className="catalog-image-search-body">
          <CatalogImageSearchUpload
            uploadedFile={uploadedFile}
            uploadedImage={uploadedImage}
            onOpenUpload={onOpenUpload}
            isParsing={parseFileAPIResponse?.isLoading}
          />
        </div>

        <CatalogImageSearchFooter
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
        />
      </div>
    </div>
  );
};
