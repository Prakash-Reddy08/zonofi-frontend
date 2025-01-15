import React, { useMemo, useState } from 'react';
import { CategoryTag } from '../catalog-list/category-tag';
import { isNumber } from 'lodash';
import { ProductVariantCategory } from '@zonofi/zono-money-store';
import './product-details-content.scss';
interface ProductDetailsContentProps {
  productDetails: {
    title: string;
    price: number;
    tags: ProductVariantCategory[];
    description: string;
    details: {
      ptr: string;
      margin: string;
      moq: number;
    };
    images: string[];
    itemInCart?: {
      quantity: number;
      orderId: number;
    };
    productVariantId: number;
  };
  hidePrice: boolean;
}
export const ProductDetailsContent: React.FC<ProductDetailsContentProps> = ({
  productDetails,
  hidePrice,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Truncate the description to 300 characters
  const truncatedDescription = useMemo(
    () =>
      productDetails.description.length > 300
        ? productDetails.description.slice(0, 300) + '...'
        : productDetails.description,
    [productDetails]
  );
  const isPtrGraterThanOne = useMemo(
    () =>
      isNumber(Number(productDetails.details.ptr)) &&
      Number(productDetails.details.ptr) > 1,
    [productDetails]
  );
  console.log('ptrP', productDetails.details.ptr);
  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };
  return (
    <div className="product-details-content">
      <div className="product-details-content-info">
        <div className="product-title-description">
          <div className="product-header">
            <div className="categories">
              {productDetails.tags.map((category, index) => (
                <CategoryTag key={index} category={category} />
              ))}
            </div>
            <div className="product-title font-primary-semibold">
              {productDetails.title}
            </div>
            <div className="product-price font-primary-bold">
              ₹{productDetails.price.toFixed(2)}
            </div>
          </div>

          <div className="description">
            <div className="description-header font-primary-semibold">
              DESCRIPTION
            </div>
            <div className="font-primary product-description">
              {isExpanded ? productDetails.description : truncatedDescription}
              {productDetails.description.length > 300 && (
                <span
                  onClick={toggleReadMore}
                  className="read-more font-primary"
                >
                  {isExpanded ? 'Read Less' : 'Read More'}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="product-other-details">
          <div className="other-details-header font-primary-semibold">
            OTHER DETAILS
          </div>
          <div className="other-details-wrapper">
            {!hidePrice && isPtrGraterThanOne && (
              <div className="details-row-top">
                <div className="font-primary price-container">
                  <span
                    className="font-primary price-category"
                    style={{
                      color: '#8c8c8c',
                      fontWeight: 400,
                      fontSize: '12px',
                    }}
                  >
                    PTR
                  </span>
                  <span className="value font-primary-semibold">
                    ₹ {productDetails.details.ptr}
                  </span>
                </div>
                <div className="price-container">
                  <span
                    className="font-primary price-category"
                    style={{
                      color: '#8c8c8c',
                      fontWeight: 400,
                      fontSize: '12px',
                    }}
                  >
                    Margin
                  </span>
                  <span className="value font-primary-semibold">
                    ₹ {productDetails.details.margin}
                  </span>
                </div>
              </div>
            )}
            <div className="details-row-bottom">
              <div className="price-container">
                <span
                  className="font-primary price-category"
                  style={{
                    color: '#8c8c8c',
                    fontWeight: 400,
                    fontSize: '12px',
                  }}
                >
                  MOQ
                </span>
                <span className="value font-primary-semibold">
                  ₹ {productDetails.details.moq}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
