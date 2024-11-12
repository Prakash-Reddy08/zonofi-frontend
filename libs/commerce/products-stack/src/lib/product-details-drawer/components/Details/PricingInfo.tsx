import React from 'react';
import { ProductDetails } from '../../types/ProductTypes';

interface PricingInfoProps {
  pricing: ProductDetails['pricing'];
}

const PricingInfo: React.FC<PricingInfoProps> = ({ pricing }) => {
  return (
    <div className="mt-4">
      <h3 className="font-semibold mb-2">Pricing & Tax</h3>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <p className="text-sm text-gray-500">Selling Price</p>
          <p>₹{pricing.sellingPrice}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">MRP</p>
          <p>₹{pricing.mrp}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Tax Category</p>
          <p>{pricing.taxCategory}</p>
        </div>
      </div>
    </div>
  );
};

export default PricingInfo;