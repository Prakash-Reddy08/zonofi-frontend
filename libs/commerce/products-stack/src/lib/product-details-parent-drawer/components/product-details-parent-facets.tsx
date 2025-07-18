import React from 'react';
import { ProductFacetMap } from '../interface';

interface ProductDetailsParentFacetsProps {
  facets: ProductFacetMap;
  onSelectFacet: (facetCode: string, facetValue: string) => void;
}

export const ProductDetailsParentFacets: React.FC<
  ProductDetailsParentFacetsProps
> = ({ facets, onSelectFacet }) => {
  return (
    <div className="product-details-parent-drawer-facets">
      {Object.keys(facets)?.map((facet: string, i: number) => {
        return (
          <div className="product-details-parent-drawer-facets-facet" key={i}>
            <div className="product-details-parent-drawer-facets-facet-name ">
              <span>{`${facets?.[facet]?.facetName || `{NA}`}`}: </span>
              <span className="primary-font-semibold">
                {
                  facets?.[facet]?.facetValues?.find((i) => i?.isActive)
                    ?.facetValue
                }
              </span>
            </div>
            <div className="product-details-parent-drawer-facets-facet-list">
              {facets?.[facet]?.facetValues?.map((fValue, index) => {
                return (
                  <div
                    className={`product-details-parent-drawer-facets-facet-list-item ${
                      fValue?.isActive
                        ? `product-details-parent-drawer-facets-facet-list-item-active`
                        : ``
                    }`}
                    onClick={() =>
                      onSelectFacet(
                        facets?.[facet]?.facetCode,
                        fValue?.facetValue || ''
                      )
                    }
                  >
                    <span>{fValue?.facetValue}</span>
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
