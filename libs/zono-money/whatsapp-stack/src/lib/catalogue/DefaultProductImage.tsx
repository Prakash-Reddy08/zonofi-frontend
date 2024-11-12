import { SVGS } from '@zonofi/zono-money-design-system';
import React from 'react';

export const DefaultProductImage: React.FC = () => {
  return (
    <div className="default-product-image">
      <img className="" src={SVGS.DefaultProduct} />
    </div>
  );
};
