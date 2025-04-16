import React, { useLayoutEffect } from 'react';
import './ProductHeader.scss';
import { Chip } from '@mui/material';
import { Product } from './DetailsTab';
import { SHARED_SVGS } from '@zonofi/shared';

interface ProductHeaderProps {
  product: Product;
}

const ProductHeader: React.FC<ProductHeaderProps> = ({ product }) => {
  const [imageSrc, setImageSrc] = React.useState(SHARED_SVGS.DefaultProduct);
  const [isLoading, setIsLoading] = React.useState(true);

  const checkImageExists = async (url: string): Promise<boolean> => {
    return true;
    try {
      const response = await fetch(url, {
        method: 'HEAD',
        cache: 'no-cache',
      });
      return (
        response.ok &&
        (response.headers.get('Content-Type')?.startsWith('image/') ?? false)
      );
    } catch {
      return false;
    }
  };

  const getModifiedImageUrl = async (url: string) => {
    if (!url || !url.trim()) return SHARED_SVGS.DefaultProduct;

    try {
      const urlObj = new URL(url);
      urlObj.searchParams.set('width', '72');
      urlObj.searchParams.set('height', '72');
      const modifiedUrl = urlObj.toString();

      const imageExists = await checkImageExists(modifiedUrl);
      if (!imageExists) {
        console.warn(`Image not found or invalid: ${modifiedUrl}`);
        return SHARED_SVGS.DefaultProduct;
      }
      return modifiedUrl;
    } catch (error) {
      console.warn(`Invalid image URL: ${url}`, error);
      return SHARED_SVGS.DefaultProduct;
    }
  };
  useLayoutEffect(() => {
    if (product?.redirectUrl) {
      getModifiedImageUrl(product?.redirectUrl)
        .then(setImageSrc)
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, [product?.redirectUrl]);
  return (
    <div className="details-tab-item-product-header">
      <div className="details-tab-item-product-header-left">
        <img src={imageSrc} width={72} height={72} alt={product.name} />
      </div>
      <div className="details-tab-item-product-header-right">
        <span className="details-tab-item-product-header-right-text primary-font-regular">
          SKU: {product?.sku}
          {product.isFreeProduct && (
            <span className="free-product">• Free Product</span>
          )}
        </span>
        <span className="details-tab-item-product-header-right-title primary-font-semibold">
          {product?.name}
        </span>
        <span className="details-tab-item-product-header-right-price primary-font-semibold">
          {product?.price}
        </span>
        <div className="details-tab-item-product-header-right-tags">
          {product.categories?.map((category) => (
            <span className="tag" key={category.categoryName}>
              {category.categoryName}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductHeader;
