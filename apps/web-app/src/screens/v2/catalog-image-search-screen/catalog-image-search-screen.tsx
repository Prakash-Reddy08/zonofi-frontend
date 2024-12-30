import React from 'react';
import './catalog-image-search-screen.scss';
import { SVGS } from '@zonofi/zono-money-design-system';
import { useCatalogImageSearchScreen } from './useCatalogImageSearchScreen';
import {
  CatalogImageSearchFooter,
  CatalogImageSearchResult,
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
    showResult,
    setShowResult,
    goBackToSearch,
  } = useCatalogImageSearchScreen();

  return (
    <div className="catalog-image-search-container">
      {showResult ? (
        parseFileAPIResponse?.data?.items?.matches?.length !== 0 ? (
          <CatalogImageSearchResult
            imagePreview={uploadedImage}
            productList={parseFileAPIResponse?.data?.items?.matches}
            goBackToSearch={goBackToSearch}
          />
        ) : (
          <span>No Result Found</span>
        )
      ) : (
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
          {!parseFileAPIResponse?.isLoading && (
            <CatalogImageSearchFooter
              selectedOption={selectedOption}
              setSelectedOption={setSelectedOption}
            />
          )}
        </div>
      )}
    </div>
  );
};
