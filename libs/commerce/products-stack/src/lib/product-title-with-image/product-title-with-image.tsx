import React from 'react';
import './product-title-with-image.scss';
import { ProductImage, getTagItem } from '@zonofi/shared';
import { ProductVariants } from '@zonofi/seller-rtk-store';

interface ProductTitleWithImageProps {
  product: ProductVariants;
  onClick: () => any;
}

export const ProductTitleWithImage: React.FC<ProductTitleWithImageProps> = ({
  product,
  onClick,
}) => {
  return (
    <div className="product-title-with-image" onClick={onClick}>
      <ProductImage productImage={product?.assets?.[0]?.redirectUrl} />
      <div className="product-title-with-image-info">
        <span className="product-title-with-image-sku  primary-font-regular">
          SKU: {product?.sku}
        </span>
        <span className="product-title-with-image-name  primary-font-bold">
          {product?.name}
        </span>
        <span className="product-title-with-image-categories  primary-font-regular">
          {product?.categories?.map(
            (item: any) =>
              item &&
              getTagItem(item['categoryName'], 20, false, false, () => null)
          )}
        </span>
      </div>
    </div>
  );
};
