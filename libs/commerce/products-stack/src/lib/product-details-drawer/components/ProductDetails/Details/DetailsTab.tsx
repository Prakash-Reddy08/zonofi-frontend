import React from 'react';
import { Product } from '../../../types/product';
import ProductHeader from './ProductHeader';
import './DetailsTab.scss';

interface DetailsTabProps {
  product: Product;
}

const DetailsTab: React.FC<DetailsTabProps> = ({ product }) => {
  return (
    <div className="details-tab">
      <ProductHeader product={product} />

      <section className="description">
        <h3>Description</h3>
        <p>{product.description}</p>
      </section>

      <section>
        <h3>HSN Code</h3>
        <p>{product.hsnCode}</p>
      </section>

      <section className="pricing">
        <h3>Pricing & Tax</h3>
        <div className="pricing-grid">
          <div>
            <label>Selling Price</label>
            <span>{product.price}</span>
          </div>
          <div>
            <label>MRP</label>
            <span>₹90</span>
          </div>
          <div>
            <label>Tax Category</label>
            <span>{product.taxCategory}</span>
          </div>
        </div>
      </section>

      <section className="pack-size">
        <h3>Base Unit & Pack Size</h3>
        <div className="pack-size-grid">
          <div>
            <label>Base UoM</label>
            <span>{product.baseUom}</span>
          </div>
          <div>
            <label>Pack Size</label>
            <span>{product.packSizeValue}</span>
          </div>
          <div>
            <label>Box Quantity</label>
            <span>{product.boxQuantity}</span>
          </div>
        </div>
      </section>

      {/* <button className="edit-button">
        <span className="edit-icon">✎</span>
        Edit Product Details
      </button> */}
    </div>
  );
};

export default DetailsTab;