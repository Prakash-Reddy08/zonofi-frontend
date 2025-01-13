import React from 'react';
import {
  ProductDetails,
  ProductGallery,
  ProductFooter,
} from '@zonofi/zono-money-whatsapp-stack';
import { useProductDetails } from './hooks/useProductDetails';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import './product-details-screen.scss';

export const ProductDetailsScreen: React.FC = () => {
  const {
    productVariantId,
    productDetails,
    getProductDetailsResponse,
    onAddToCart,
    onIncrement,
    onDecrement,
    onDelete,
    onChangeQuantity,
    error,
    isLoading,
    totalCartItems,
    hidePrice,
  } = useProductDetails();

  if (getProductDetailsResponse?.isLoading) {
    return (
      <div className="product-details-screen-loading">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="product-details-screen">
      <ProductGallery
        images={productDetails?.images}
        totalCartItems={totalCartItems}
      />
      <ProductDetails productDetails={productDetails} hidePrice={hidePrice} />
      <ProductFooter
        productDetails={productDetails}
        onAddToCart={onAddToCart}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
        isLoading={isLoading}
        onChangeQuantity={onChangeQuantity}
      />
    </div>
  );
};
