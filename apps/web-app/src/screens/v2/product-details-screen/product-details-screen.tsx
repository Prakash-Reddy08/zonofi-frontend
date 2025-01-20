// ProductDetails.jsx
import React from 'react';
import './product-details-screen.scss';
import { SVGS } from '@zonofi/zono-money-design-system';
import {
  MoqErrorSnackBar,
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
    isMoqError,
    onDelete,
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
          isMoqError={isMoqError}
          onDelete={onDelete}
        />
      </div>
      {isMoqError && (
        <div className="moq-error-snackbar-container">
          <MoqErrorSnackBar number={productDetails.details.moq} />
        </div>
      )}
    </div>
  );
};
