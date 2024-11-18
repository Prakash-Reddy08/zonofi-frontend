import React from 'react';
import './product-image.scss';
import { SHARED_SVGS } from '../assets';

interface ProductImageProps {
  productImage: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({ productImage }) => {
  return (
    <img
      src={productImage ? productImage : SHARED_SVGS.DefaultProduct}
      className="product_item_default_img"
      alt=""
      width={40}
      height={40}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = SHARED_SVGS.DefaultProduct;
      }}
    />
  );
};
