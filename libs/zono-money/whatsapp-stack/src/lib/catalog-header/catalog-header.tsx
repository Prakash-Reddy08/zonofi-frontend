import React from 'react';
import './catalog-header.scss';
import { useCatalogHeader } from './useCatalogHeader';
import { SVGS } from '@zonofi/zono-money-design-system';

export const CatalogHeader: React.FC = () => {
  const { showSearch, setShowSearch, searchKey, setSearchKey, getName } =
    useCatalogHeader();

  if (showSearch) {
    return (
      <div className="catalog-header-search font-primary">
        <div className="catalog-header-search-root">
          <img
            height={15}
            width={15}
            src={SVGS.LeftArrowBlack}
            onClick={() => {
              setSearchKey('');
              setShowSearch(false);
            }}
          />
          <input
            className="catalog-header-search-input font-primary-semibold"
            value={searchKey}
            placeholder="Search with Product name or SKU"
            autoFocus
            onChange={(e) => {
              setSearchKey(e?.target?.value);
            }}
          />
          {searchKey?.length !== 0 && (
            <>
              <img
                src={SVGS.XCircle}
                onClick={() => {
                  setSearchKey('');
                }}
              />
              <div className="catalog-header-search-root-divider" />
            </>
          )}
          <img src={SVGS.CameraBlue} />
        </div>
      </div>
    );
  }

  return (
    <div className="catalog-header font-primary">
      <div className="catalog-header-seller">
        <div className="catalog-header-seller-logo font-primary-semibold">
          {getName('Wagmare Foods')}
        </div>
        <div className="catalog-header-seller-info">
          <span className="catalog-header-seller-info-name font-primary-semibold">
            Wagmare Foods
          </span>
          <span className="catalog-header-seller-info-subtitle font-primary">
            Campaign: Book Order
          </span>
        </div>
      </div>
      <div className="catalog-header-options">
        <img src={SVGS.Search} onClick={() => setShowSearch(true)} />
        <img src={SVGS.Camera} />
        <img src={SVGS.Cart} />
      </div>
    </div>
  );
};
