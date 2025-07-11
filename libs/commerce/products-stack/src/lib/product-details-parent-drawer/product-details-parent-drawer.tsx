import React from 'react';
import { Drawer } from '@mui/material';
import './product-details-parent-drawer.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { useProductDetailsParentDrawer } from './use-product-details-parent-drawer';
import { getFormattedAmount } from '@zonofi/common';
import { TailSpin } from 'react-loader-spinner';

interface ProductDetailsDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  productId: number;
}

export const ProductDetailsParentDrawer: React.FC<
  ProductDetailsDrawerProps
> = ({ open, closeDrawer, productId }) => {
  const { productDetails, facets, onSelectFacet, isLoading, activeVariant } =
    useProductDetailsParentDrawer({
      productId,
    });

  return (
    <Drawer
      open={open}
      onClose={() => {
        closeDrawer();
      }}
      anchor="right"
      PaperProps={{
        sx: {
          backgroundColor: '#fff',
          width: '35%',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      {isLoading ? (
        <div className="product-details-parent-drawer-loading">
          <TailSpin height={40} width={40} />
        </div>
      ) : (
        <div className="product-details-parent-drawer primary-font-regular seller-font-size-regular">
          <div className="product-details-parent-drawer-header">
            <span className="primary-font-semibold">
              Parent Product Details
            </span>
            <SHARED_SVGS.CloseIconNewComp />
          </div>
          <div className="product-details-parent-drawer-body">
            <div className="product-details-parent-drawer-container">
              <span className="primary-font-semibold">
                SKU: {productDetails?.parentSku}
              </span>
            </div>
            <div className="product-details-parent-drawer-container">
              <div className="product-details-parent-drawer-info">
                <span>SKU: {activeVariant?.sku}</span>
                <span className="primary-font-semibold">
                  {activeVariant?.name}
                </span>
              </div>
              <div className="product-details-parent-drawer-facets">
                {Object.keys(facets)?.map((facet: string, i: number) => {
                  return (
                    <div
                      className="product-details-parent-drawer-facets-facet"
                      key={i}
                    >
                      <span className="product-details-parent-drawer-facets-facet-name ">
                        {`${facets?.[facet]?.facetName || `{NA}`}`}:
                      </span>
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
              <div className="product-details-parent-drawer-description">
                <span className="seller-font-size-small">Description</span>
                <span>
                  {activeVariant?.shortDescription?.length
                    ? activeVariant?.shortDescription
                    : '-'}
                </span>
              </div>
              <div className="product-details-parent-drawer-hsn">
                <span className="seller-font-size-small">HSN Code</span>
                <span>
                  {activeVariant?.hsnCode?.length
                    ? activeVariant?.hsnCode
                    : '-'}
                </span>
              </div>
            </div>
            <span className="primary-font-semibold seller-font-size-regular">
              {productDetails?.productVariants?.length} Variant(s)
            </span>
            {productDetails?.productVariants?.map((variant) => {
              return (
                <div className="product-details-parent-drawer-variant">
                  <span className="product-details-parent-drawer-variant-title primary-font-semibold">
                    {variant?.name}
                  </span>
                  <div className="product-details-parent-drawer-variant-sku seller-font-size-small">
                    <span>SKU: {variant?.sku}</span>
                  </div>
                  <span className="product-details-parent-drawer-variant-price primary-font-semibold">
                    Price: {getFormattedAmount(variant?.price)}
                  </span>
                  <div className="product-details-parent-drawer-variant-categories"></div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Drawer>
  );
};
