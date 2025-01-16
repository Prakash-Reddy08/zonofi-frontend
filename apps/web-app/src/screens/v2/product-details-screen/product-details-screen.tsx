// ProductDetails.jsx
import React, { useEffect, useState } from 'react';
import './product-details-screen.scss';
import { SVGS } from '@zonofi/zono-money-design-system';
import {
  ProductDetailsContent,
  ProductDetailsHeader,
  ProductDetailsImageGallery,
  ProductFooter,
} from '@zonofi/zono-money-whatsapp-stack';
import { useProductDetails } from './hooks/useProductDetails';

export const ProductDetailsScreen = () => {
  const {
    productDetails,
    onAddToCart,
    onIncrement,
    onDecrement,
    onChangeQuantity,
    isLoading,
    totalCartItems,
    hidePrice,
    addedToCart,
  } = useProductDetails();

  return (
    <div className="product-details">
      <ProductDetailsHeader
        productName={productDetails.title}
        totalCartItems={totalCartItems}
      />
      <ProductDetailsImageGallery images={productDetails.images} />
      <ProductDetailsContent
        productDetails={productDetails}
        hidePrice={hidePrice}
      />
      <div className="product-details-footer-container">
        {addedToCart && (
          <div className="added-to-cart font-primary">
            <img src={SVGS.CheckGreenIcon} alt="added-to-cart" />
            Added To Cart
          </div>
        )}
        <ProductFooter
          productDetails={productDetails}
          onAddToCart={onAddToCart}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
          isLoading={isLoading}
          onChangeQuantity={onChangeQuantity}
        />
      </div>
    </div>
  );
};
