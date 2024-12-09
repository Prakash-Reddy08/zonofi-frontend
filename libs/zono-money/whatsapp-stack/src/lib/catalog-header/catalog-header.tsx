import React from 'react';
import './catalog-header.scss';
import { useCatalogHeader } from './useCatalogHeader';
import { SVGS } from '@zonofi/zono-money-design-system';

export const CatalogHeader: React.FC = () => {
  const { getName } = useCatalogHeader();
  return (
    <div className="catalog-header">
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
        <img src={SVGS.Search} />
        <img src={SVGS.Camera} />
        <img src={SVGS.Cart} />
      </div>
    </div>
  );
};
