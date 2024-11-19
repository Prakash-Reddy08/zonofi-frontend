import React from 'react';

import ProductHeader from './ProductHeader';
import { SHARED_SVGS } from '@zonofi/shared';
import './DetailsTab.scss';
import { CategoryFilterItem } from '@zonofi/seller-rtk-store';

export interface Product {
  sku: string;
  name: string;
  packSize: string;
  taxCategory: string;
  price: string;
  tags: string[];
  description: string;
  hsnCode: string;
  baseUom: string;
  packSizeValue: string;
  boxQuantity: string;
  isFreeProduct?: boolean;
  qtyMultiplier?: any;
  maxOrderQty?: any;
  expiryDate?: string;
  minRemShelfLife?: any;
  condition?: string;
  sortOrder?: any;
  grossWeight?: any;
  netWeight?: any;
  volume?: any;
  redirectUrl?: string;
  MRP?: string;
  categories?: CategoryFilterItem[];
}
interface DetailsTabProps {
  product: Product;
  onOpenEditDrawer?: () => void;
}

const DetailsTab: React.FC<DetailsTabProps> = ({
  product,
  onOpenEditDrawer,
}) => {
  return (
    <div className="details-tab">
      <div className="handle-scroll">
        <ProductHeader product={product} />

        <section className="description ">
          <h3>Description</h3>
          <p style={{ marginTop: '12px' }}>{product.description}</p>

          <h3>HSN Code</h3>
          <p>{product.hsnCode}</p>
        </section>
        <hr className="product-hr" />
        <section className="pricing">
          <h3 className="section-heading">Pricing & Tax</h3>
          <div className="pricing-grid">
            <div>
              <label>Selling Price</label>
              <span>{product.price}</span>
            </div>
            <div>
              <label>MRP</label>
              <span>{product.MRP}</span>
            </div>
            <div>
              <label>Tax Category</label>
              <span>{product.taxCategory}</span>
            </div>
          </div>
        </section>
        <hr className="product-hr" />
        <section className="pack-size">
          <h3 className="section-heading">Base Unit & Pack Size</h3>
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
        <hr className="product-hr" />
        <section className="pack-size">
          <h3 className="section-heading">Product Attributes</h3>
          <div className="pack-size-grid">
            <div>
              <label>Remaining Shelf Life</label>
              <span>{product?.minRemShelfLife}</span>
            </div>
            <div>
              <label>Max Order Qty</label>
              <span>{product.maxOrderQty}</span>
            </div>
            <div>
              <label>Qty Multiplier</label>
              <span>{product.qtyMultiplier}</span>
            </div>
            <div>
              <label>Product Expiry</label>
              <span>{product?.expiryDate}</span>
            </div>
          </div>
        </section>
        <hr className="product-hr" />
        <section className="pack-size">
          <h3 className="section-heading">Shipping and size</h3>
          <div className="pack-size-grid">
            <div>
              <label>Gross Weight</label>
              <span>{product?.grossWeight}</span>
            </div>
            <div>
              <label>Net Weight</label>
              <span>{product?.netWeight}</span>
            </div>
            <div>
              <label>Volume</label>
              <span>{product?.volume}</span>
            </div>
          </div>
        </section>
      </div>
      <div className="edit-button-container">
        <button className="edit-button" onClick={onOpenEditDrawer}>
          <span className="edit-icon">
            <img src={SHARED_SVGS?.EditIcon} alt="editIcon" />
          </span>
          Edit Product Details
        </button>
      </div>
    </div>
  );
};

export default DetailsTab;
