import React, { useState } from 'react';
import { X } from 'lucide-react';
import { productDetails, cfaList, productImages } from '../data/mockData';
import TabHeader from './Tabs/TabHeader';
import ProductInfo from './Details/ProductInfo';
import PricingInfo from './Details/PricingInfo';
import CFAList from './CFAs/CFAList';
import ProductImages from './Images/ProductImages';
import '../styles/ProductDetails.scss';

const ProductDetails: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'details' | 'images' | 'cfas'>('details');

  const renderDetailsTab = () => (
    <div>
      <ProductInfo product={productDetails} />
      <div className="description">
        <h3 className="font-semibold mb-2">Description</h3>
        <p className="text-gray-600">{productDetails.description}</p>
      </div>
      <PricingInfo pricing={productDetails.pricing} />
    </div>
  );

  return (
    <div className="tabs-container">
      <div className="flex justify-between items-center p-4 border-b">
        <h1 className="text-xl font-semibold">Product Details</h1>
        <button className="text-gray-500 hover:text-gray-700">
          <X size={20} />
        </button>
      </div>

      <TabHeader activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="tab-content">
        {activeTab === 'details' && renderDetailsTab()}
        {activeTab === 'images' && <ProductImages images={productImages} />}
        {activeTab === 'cfas' && <CFAList cfas={cfaList} />}
      </div>
    </div>
  );
};

export default ProductDetails;