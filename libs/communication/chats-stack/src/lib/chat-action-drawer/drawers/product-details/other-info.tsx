import { ProductVariants } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import React from 'react';
import { DisplayItem } from './display-item';

interface OtherInfoProps {
  product: ProductVariants;
}

export const OtherInfo: React.FC<OtherInfoProps> = ({ product }) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <>
      <div className="details-container">
        <div
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: theme.text.primary,
          }}
        >
          Stock and Sales
        </div>
        <div className="row">
          <div className="column">
            <DisplayItem header="Product Title" value={product?.name || '-'} />
            <DisplayItem
              header="Sales (Last 30 Days)"
              value={product?.sales?.toString() || '-'}
            />
          </div>
          <div className="column">
            <DisplayItem header="CFA Inventory" value={'-'} />
            <DisplayItem header="Inventory Days" value={'-'} />
          </div>
        </div>
      </div>
      <div className="details-container">
        <div
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: theme.text.primary,
          }}
        >
          Product Attributes
        </div>
        <div className="row">
          <div className="column">
            <DisplayItem
              header="Sort Order"
              value={product?.sortOrder?.toString() || '-'}
            />
            <DisplayItem
              header="Max Order Qty"
              value={product?.maxOrderQty?.toString() || '-'}
            />
            <DisplayItem
              header="Product Expiry"
              value={product?.expiryDate || '-'}
            />
            <DisplayItem header="ZINS" value={String(product?.ZINS)} />
          </div>
          <div className="column">
            <DisplayItem
              header="Min Order Qty"
              value={product?.minOrderQty?.toString() || '-'}
            />
            <DisplayItem
              header="Qty Multiplier"
              value={product?.qtyMultiplier?.toString() || '-'}
            />
            <DisplayItem
              header="Conditions"
              value={product?.condition || '-'}
            />
            <DisplayItem
              header="Remaining Shelf Life"
              value={product?.minRemShelfLife?.toString() || '-'}
            />
          </div>
        </div>
      </div>
      <div className="details-container">
        <div
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: theme.text.primary,
          }}
        >
          Shipping & Size{' '}
        </div>
        <div className="row">
          <div className="column">
            <DisplayItem
              header="Gross Weight"
              value={product?.grossWeight?.toString() || '-'}
            />
            <DisplayItem
              header="Volume"
              value={product?.volume?.toString() || '-'}
            />
          </div>
          <div className="column">
            <DisplayItem
              header="Net Weight"
              value={product?.netWeight?.toString() || '-'}
            />
          </div>
        </div>
      </div>
    </>
  );
};
