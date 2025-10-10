import React from 'react';
import { GetScheme } from '@zonofi/seller-rtk-store';
import { ProductImage, SegmentTag } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';

interface SchemeProductDetailsProps {
  schemeDetails: GetScheme | undefined;
}

export const SchemeProductDetails: React.FC<SchemeProductDetailsProps> = ({
  schemeDetails,
}) => {
  const schemeProductDetailsList: any[] = [
    {
      label: 'Price',
      amount: schemeDetails?.pts
        ? getFormattedAmount(Number(schemeDetails?.pts ?? 0))
        : '-',
    },
    {
      label: 'Price with Margin',
      amount: schemeDetails?.ptr
        ? getFormattedAmount(Number(schemeDetails?.ptr ?? 0))
        : '',
    },
    {
      label: 'MRP',
      amount: schemeDetails?.mrp
        ? getFormattedAmount(Number(schemeDetails?.mrp ?? 0))
        : '',
    },
  ];

  return (
    <div className="scheme-details-container">
      <span className="scheme-details-container-title">Product Details</span>
      <div className="scheme-product-details-container">
        <ProductImage productImage={schemeDetails?.productImageLink ?? ''} />

        <div className="scheme-product-details-container-desc">
          <span className="scheme-product-details-container-desc-sku">
            SKU:{schemeDetails?.sku}
          </span>
          <span className="scheme-product-details-container-desc-text">
            {schemeDetails?.name}
          </span>
          {schemeDetails?.category && (
            <span className="scheme-product-details-container-desc-tag">
              {schemeDetails?.category}
            </span>
          )}
          <span
            className="product-title-with-image-categories  primary-font-regular"
            style={{ gap: '6px' }}
          >
            {schemeDetails?.segments && schemeDetails?.segments?.length > 0
              ? schemeDetails?.segments?.map((item, index) => (
                  <SegmentTag key={index} mainText={item.segmentName} />
                ))
              : null}
          </span>
        </div>
      </div>
      <div>
        <div className="scheme-product-description">
          {schemeProductDetailsList?.map((eachScheme) => {
            return (
              <div className="scheme-product-description-each">
                <span className="scheme-product-description-each-label">
                  {eachScheme?.label}
                </span>
                <span className="scheme-product-description-each-amount">
                  {eachScheme?.amount}
                </span>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 16 }}>
          <div className="scheme-product-description">
            <div className="scheme-product-description-each">
              <span className="scheme-product-description-each-label">UPC</span>
              <span className="scheme-product-description-each-amount">
                {schemeDetails?.upc}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
