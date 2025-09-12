import { getFormattedAmount } from '@zonofi/common';
import { Product } from '@zonofi/seller-rtk-store';
import { getTagItem } from '@zonofi/shared';
import React from 'react';

export const ProductDetailsParentVariantList: React.FC<{
  productDetails: Product | undefined;
  onClick: (id: number) => void;
}> = ({ productDetails, onClick }) => {
  return (
    <>
      <span className="primary-font-semibold seller-font-size-regular">
        {productDetails?.productVariants?.length} VARIANT(S)
      </span>
      {productDetails?.productVariants?.map((variant) => {
        return (
          <div
            className="product-details-parent-drawer-variant"
            onClick={() => onClick(variant?.productVariantId || 0)}
          >
            <span className="product-details-parent-drawer-variant-title primary-font-semibold">
              {variant?.name}
            </span>
            <div className="product-details-parent-drawer-variant-sku seller-font-size-small">
              <span>SKU: {variant?.sku}</span>
            </div>
            <span className="product-details-parent-drawer-variant-price primary-font-semibold">
              Price: {getFormattedAmount(variant?.price / 100)}
            </span>
            <div className="product-details-parent-drawer-variant-categories">
              {variant?.categories?.map(
                (item: any) =>
                  item &&
                  getTagItem(item['categoryName'], 20, false, false, () => null)
              )}
            </div>
          </div>
        );
      })}
    </>
  );
};
