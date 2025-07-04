import React from 'react';
import './product-details-facets.scss';
import { ProductFacetMap } from '@zonofi/zono-money-store';

interface ProductDetailsFacetsProps {
  facets: ProductFacetMap;
}

export const ProductDetailsFacets: React.FC<ProductDetailsFacetsProps> = ({
  facets,
}) => {
  return (
    <div className="product-details-facets">
      {Object.keys(facets)?.map((facet: string, i: number) => {
        return (
          <div className="product-details-facets-facet font-primary" key={i}>
            <span className="product-details-facets-facet-name ">
              {`${facets?.[facet]?.facetName || `{NA}`}`}-(
              {facets?.[facet]?.facetCode}):
            </span>
            <div className="product-details-facets-facet-list">
              {facets?.[facet]?.facetValues?.map((fValue, index) => {
                return (
                  <div
                    className={`product-details-facets-facet-list-item ${
                      index === 0
                        ? `product-details-facets-facet-list-item-active`
                        : ``
                    }`}
                  >
                    <span className="font-primary ">{fValue?.facetValue}</span>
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
