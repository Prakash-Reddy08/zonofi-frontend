import React from 'react';
import './product-details-facets.scss';
import { Facets } from '@zonofi/zono-money-store';

interface ProductDetailsFacetsProps {
  facets: Facets[];
}

export const ProductDetailsFacets: React.FC<ProductDetailsFacetsProps> = ({
  facets,
}) => {
  return (
    <div className="product-details-facets">
      {facets?.map((facet) => {
        return (
          <div className="product-details-facets-facet font-primary">
            <span className="product-details-facets-facet-name ">
              {facet?.name}:
            </span>
            <div className="product-details-facets-facet-list">
              {facet?.values?.map((fValue) => {
                return (
                  <div className="product-details-facets-facet-list-item">
                    <span className="font-primary">{fValue?.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
