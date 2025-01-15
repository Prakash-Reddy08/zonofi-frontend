// ProductDetails.jsx
import React, { useEffect, useState } from 'react';
import './product-details-screen-v2.scss';
import { SVGS } from '@zonofi/zono-money-design-system';
import {
  ProductDetailsContent,
  ProductDetailsHeader,
  ProductDetailsImageGallery,
  ProductFooter,
} from '@zonofi/zono-money-whatsapp-stack';
import { useProductDetails } from './hooks/useProductDetails';

export const ProductDetailsV2 = () => {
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
    addToCartAPIResponse,
  } = useProductDetails();

  const [addedToCart, setAddedToCart] = useState(false);
  useEffect(() => {
    if (addToCartAPIResponse?.isSuccess) {
      setAddedToCart(true);
      setTimeout(() => {
        setAddedToCart(false);
      }, 2000);
    }
  }, [addToCartAPIResponse]);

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
