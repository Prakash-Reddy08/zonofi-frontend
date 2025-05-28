import { ProductImage, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

export const SchemeProductDetails: React.FC<any> = () => {
  const schemeProductDetailsList: any[] = [
    {
      label: 'Price',
      amount: '₹ 122.00',
    },
    {
      label: 'Price with Margin',
      amount: '₹100',
    },
    {
      label: 'MRP',
      amount: '₹200',
    },
  ];

  return (
    <div className="scheme-details-container">
      <span className="scheme-details-container-title">Product Details</span>
      <div className="scheme-product-details-container">
        <ProductImage
          productImage={
            'https://images-qa.zono.digital/?workspaceId=aba9c750-ea37-4a1f-8d25-014b2209b505&filename=AG01-001.jpeg&documentType=products&width=1024&height=1024'
          }
        />

        <div className="scheme-product-details-container-desc">
          <span className="scheme-product-details-container-desc-sku">
            SKU: 998181444513
          </span>
          <span className="scheme-product-details-container-desc-text">
            Masala chat -100Gms
          </span>
          <span className="scheme-product-details-container-desc-tag">
            Masala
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
              <span className="scheme-product-description-each-amount">-</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
