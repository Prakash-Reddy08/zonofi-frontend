import React, { useState } from 'react';
import { X } from 'lucide-react';
import TabHeader from './Tabs/TabHeader';
import DetailsTab from './Details/DetailsTab';
import ImagesTab from './Images/ImagesTab';
import CFAsTab from './CFAs/CFAsTab';
import './ProductDetails.scss';

interface ProductDetailsProps {
  onClose?: () => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'images' | 'cfas'>('details');

  const mockProduct = {
    sku: '998181444513',
    name: 'Catch Chat Masala Powder Sprinkler, 100g Can',
    packSize: '19',
    taxCategory: 'GST-18%',
    price: '₹180.40',
    tags: ['Masala', 'Chaat'],
    description: 'Spice up your salads, snacks and fruits by sprinkling a pinch of Catch Chat Masala Sprinkler. The ingredients of Catch Chat Masala are sourced from the prime spice growing locations in India giving you high-quality spices.',
    hsnCode: '2399283749',
    baseUom: 'CAN',
    packSizeValue: '19',
    boxQuantity: '10',
    isFreeProduct: true
  };

  return (
    <div className="product-details">
      <header>
        <h1>Product Details</h1>
        <button className="close-button" onClick={onClose}>
          <X size={20} />
        </button>
      </header>

      <div className="tabs">
        <TabHeader 
          activeTab={activeTab} 
          onTabChange={(tab) => setActiveTab(tab as 'details' | 'images' | 'cfas')} 
        />

        <div className="tab-content">
          {activeTab === 'details' && <DetailsTab product={mockProduct} />}
          {activeTab === 'images' && <ImagesTab />}
          {activeTab === 'cfas' && <CFAsTab />}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;