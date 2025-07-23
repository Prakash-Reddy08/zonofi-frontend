import React from 'react';
import './product-details-facets.scss';
import { ProductFacetMap } from '@zonofi/zono-money-store';

interface ProductDetailsFacetsProps {
  facets: ProductFacetMap;
  onSelectFacet: (facetCode: any, facetValue: any) => void;
}

export const ProductDetailsFacets: React.FC<ProductDetailsFacetsProps> = ({
  facets,
  onSelectFacet,
}) => {
  return (
    <div className="product-details-facets">
      {Object.keys(facets)?.map((facet: string, i: number) => {
        return (
          <div className="product-details-facets-facet font-primary" key={i}>
            <div className="product-details-facets-facet-header ">
              <span className="product-details-facets-facet-name ">
                {`${facets?.[facet]?.facetName || `{NA}`}`}:{' '}
              </span>
              <span className="font-primary-semibold">
                {
                  facets?.[facet]?.facetValues?.find((i) => i?.isActive)
                    ?.facetValue
                }
              </span>
            </div>
            <div className="product-details-facets-facet-list">
              {facets?.[facet]?.facetValues?.map((fValue, index) => {
                return (
                  <div
                    className={`product-details-facets-facet-list-item ${
                      fValue?.isActive
                        ? `product-details-facets-facet-list-item-active`
                        : ``
                    }`}
                    onClick={() =>
                      onSelectFacet(
                        facets?.[facet]?.facetCode,
                        fValue?.facetValue
                      )
                    }
                    key={index}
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
