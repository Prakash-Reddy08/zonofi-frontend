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
  const { productDetails, getProductDetailsResponse } = useProductDetails();

  if (getProductDetailsResponse?.isLoading) {
    return (
      <div className="product-details-screen-loading">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="product-details-screen">
      <ProductGallery images={productDetails?.images} />
      <ProductDetails productDetails={productDetails} />
      <ProductFooter 
        onCancel={() => {/* handle cancel */}} 
        onContinue={() => {/* handle continue */}} 
      />
    </div>
  );
};
