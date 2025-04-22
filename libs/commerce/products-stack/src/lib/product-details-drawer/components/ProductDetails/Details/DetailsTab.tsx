import React from 'react';

import ProductHeader from './ProductHeader';
import { SHARED_LOTTIES, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import './DetailsTab.scss';
import { CategoryFilterItem } from '@zonofi/seller-rtk-store';
import { Player } from '@lottiefiles/react-lottie-player';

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
  promotions?: any;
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
  const [expandedIndex, setExpandedIndex] = React.useState<number | null>(null);

  const togglePromotion = (index: number) => {
    setExpandedIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="details-tab primary-font-regular">
      <div className="details-tab-item details-tab-item-product">
        <ProductHeader product={product} />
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
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Max Order Qty
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.maxOrderQty ? product?.maxOrderQty : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Qty Multiplier
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.qtyMultiplier ? product?.qtyMultiplier : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Product Expiry
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.expiryDate ? product?.expiryDate : '-'}
            </span>
          </div>
        </div>
      </div>
      <div className="details-tab-item">
        <div className="details-tab-item-product-header">
          <span className="detaills-tab-item product-header-heading primary-font-semibold">
            Pricing & Tax
          </span>
        </div>
        <div className="details-tab-item-product-container">
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Selling Price
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.price ? product?.price : `-`}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              MRP
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.MRP ? product?.MRP : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Tax Category
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.taxCategory ? product?.taxCategory : '-'}
            </span>
          </div>
        </div>
      </div>
      <div className="details-tab-item">
        <div className="details-tab-item-product-header">
          <span className="detaills-tab-item product-header-heading primary-font-semibold">
            Base Unit & Pack Size
          </span>
        </div>
        <div className="details-tab-item-product-container">
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Base UoM
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.baseUom ? product?.baseUom : `-`}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Pack Size
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.packSize ? product?.packSize : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Box Quantity
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.boxQuantity ? product?.boxQuantity : '-'}
            </span>
          </div>
        </div>
      </div>
      <div className="details-tab-item">
        <div className="details-tab-item-product-header">
          <span className="detaills-tab-item product-header-heading primary-font-semibold">
            Shipping and size
          </span>
        </div>
        <div className="details-tab-item-product-container">
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Gross Weight
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.grossWeight ? product?.grossWeight : `-`}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Net Weight
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.netWeight ? product?.netWeight : '-'}
            </span>
          </div>
          <div className="details-tab-item-product-container-item">
            <span className="details-tab-item-product-container-item-heading">
              Volume
            </span>
            <span className="details-tab-item-product-container-item-value">
              {product?.volume ? product?.volume : '-'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsTab;
