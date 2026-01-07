// ProductDetails.jsx
import React, { useState } from 'react';
import './product-details-screen.scss';
import {
  ProductDetailsPageV1,
  ProductDetailsPageV2,
} from '@zonofi/zono-money-whatsapp-stack';

export const ProductDetailsScreen = () => {
  const [pageVersion, setPageVersion] = useState<string>('v1');

  switch (pageVersion) {
    case 'v1':
      return <ProductDetailsPageV2 />;
    default:
      return <ProductDetailsPageV1 />;
  }
};
