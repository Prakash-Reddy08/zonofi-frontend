import React from 'react';
import './product-image.scss';
import { SHARED_SVGS } from '../assets';

interface ProductImageProps {
  productImage: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({ productImage }) => {
  const getModifiedImageUrl = (url: string) => {
    if (!url) return SHARED_SVGS.DefaultProduct;
    try {
      const urlObj = new URL(url);
      urlObj.searchParams.set('width', '40');
      urlObj.searchParams.set('height', '40');
      return urlObj.toString();
    } catch {
      return url;
    }
  };

  return (
    <img
      src={
        productImage
          ? getModifiedImageUrl(productImage)
          : SHARED_SVGS.DefaultProduct
      }
      className="product_item_default_img"
      alt=""
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = SHARED_SVGS.DefaultProduct;
      }}
    />
  );
};
