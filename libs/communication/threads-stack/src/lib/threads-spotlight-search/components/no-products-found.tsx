import { SVGS } from '@zonofi/seller-components';
import React from 'react';
import './no-products-found.scss';
interface NoProductsFoundProps {
  searchText: string;
}
export const NoProductsFound: React.FC<NoProductsFoundProps> = ({
  searchText,
}) => {
  return (
    <div className="no-products-found">
      <img src={SVGS.SearchIcon} alt="" className="no-products-found-img" />
      <div className="no-products-found-title primary-font-semibold">
        No results found
      </div>
      <div className="primary-font-regular no-products-found-text">
        No customers found for{' '}
        <span className="no-products-found-search-text primary-font-bold">
          {searchText}
        </span>
      </div>
    </div>
  );
};
