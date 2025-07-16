import React from 'react';
import { Drawer } from '@mui/material';
import './product-details-parent-drawer.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { useProductDetailsParentDrawer } from './use-product-details-parent-drawer';
import { TailSpin } from 'react-loader-spinner';
import { ProductDetailsParentFacets } from './components/product-details-parent-facets';
import { ProductDetailsParentVariantList } from './components/product-details-parent-variant-list';
import { ProductDetailsParentInfo } from './components/product-details-parent-info';

interface ProductDetailsDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  productId: number;
  onSelectVariant: (variantId: number) => void;
}

export const ProductDetailsParentDrawer: React.FC<
  ProductDetailsDrawerProps
> = ({ open, closeDrawer, productId, onSelectVariant }) => {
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
            <SHARED_SVGS.CloseIconNewComp onClick={closeDrawer} />
          </div>
          <div className="product-details-parent-drawer-body">
            <div className="product-details-parent-drawer-container">
              <span className="primary-font-semibold">
                SKU: {productDetails?.parentSku}
              </span>
            </div>
            <div className="product-details-parent-drawer-container">
              {activeVariant && (
                <ProductDetailsParentInfo product={activeVariant} />
              )}
              <ProductDetailsParentFacets
                facets={facets}
                onSelectFacet={onSelectFacet}
              />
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
            <ProductDetailsParentVariantList
              productDetails={productDetails}
              onClick={onSelectVariant}
            />
          </div>
        </div>
      )}
    </Drawer>
  );
};
