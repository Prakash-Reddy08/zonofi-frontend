import { ProductVariants } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import React from 'react';
import { DisplayItem } from './display-item';
import { getFormattedAmount } from '@zonofi/common';

interface DetailsProps {
  product: ProductVariants;
}

export const Details: React.FC<DetailsProps> = ({ product }) => {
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
          Product Details
        </div>
        <DisplayItem header="Product Title" value={product?.name || '-'} />
        <DisplayItem header="SKU Code" value={product?.sku || '-'} />
        <DisplayItem
          header="Description"
          value={product?.shortDescription || '-'}
        />
        <div className="row">
          <div className="column">
            <DisplayItem header="UPC" value={product?.upcCode || '-'} />
            <DisplayItem
              header="Division"
              value={product?.division?.[0]?.divisionCode || '-'}
            />
          </div>
          <div className="column">
            <DisplayItem header="HSN Code" value={product?.hsnCode || '-'} />
            <DisplayItem
              header="Collections"
              value={product?.collections?.[0] || '-'}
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
          Pricing & Tax
        </div>
        <div className="row">
          <div className="column">
            <DisplayItem
              header="PTS"
              value={getFormattedAmount(product?.price || 0)}
            />
            <DisplayItem
              header="MRP"
              value={getFormattedAmount(product?.MRP || 0)}
            />
          </div>
          <div className="column">
            <DisplayItem
              header="PTR"
              value={getFormattedAmount(product?.PTR || 0)}
            />
            <DisplayItem
              header="Tax Category"
              value={product?.taxCategory?.name || '-'}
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
          Base Unit & Pack Size
        </div>
        <div className="row">
          <DisplayItem header="Base UoM" value={product?.baseUom || '-'} />
          <DisplayItem
            header="Pack Size"
            value={product?.packSize?.toString() || '-'}
          />
        </div>
      </div>
    </>
  );
};
