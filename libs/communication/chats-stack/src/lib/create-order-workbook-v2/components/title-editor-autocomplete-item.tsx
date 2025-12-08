import { getFormattedAmount } from '@zonofi/common';
import {
  Product,
  ProductVariants,
  SchemeTypes,
} from '@zonofi/seller-rtk-store';
import { highlight, SHARED_SVGS, Tooltip } from '@zonofi/shared';
import React from 'react';
import { TailSpin } from 'react-loader-spinner';
import Parser from 'html-react-parser';
import './dropdown/create-order-workbook-dropdown.scss';

export const ProductTitleEditorAutoCompleteItem: React.FC<{
  item: Product;
  isAlreadyAdded: boolean;
  isAddingNow: boolean;
  searchKey: string;
  productVariant: ProductVariants;
}> = ({ item, isAlreadyAdded, isAddingNow, searchKey, productVariant }) => {
  return (
    <div
      className={`create-order-workbook-table-dropdown-result-list-item ${
        isAlreadyAdded || isAddingNow
          ? 'create-order-workbook-table-dropdown-result-list-inactive'
          : ''
      }`}
    >
      <div className="create-order-workbook-table-dropdown-result-list-item-left">
        <span className="font-primary">
          {Parser(highlight(item?.productVariants?.[0]?.name, searchKey))}
        </span>
        <Tooltip
          title={(item?.productVariants?.[0]?.facets || [])
            ?.map((item) => `${item?.name}: ${item?.values?.[0]?.facetValue}`)
            .join(' • ')}
        >
          <span className="primary-font-regular product-title-with-image-facets">
            {(item?.productVariants?.[0]?.facets || [])?.map((item, i, arr) => {
              return `${item?.name}: ${
                item?.values?.[0]?.facetValue
              }${i < arr.length - 1 ? ' • ' : ''}`;
            })}
          </span>
        </Tooltip>
        <div className="product-promotion primary-font-regular">
          {productVariant?.promotions &&
            productVariant?.promotions?.length !== 0 &&
            productVariant?.promotions?.map((item) => (
              <div
                className={`product-promotion-item ${
                  SchemeTypes.BUYXGETY === item?.promotionType
                    ? 'buy-x-get-y'
                    : 'buy-x-get-discount'
                }`}
              >
                <img
                  src={
                    SchemeTypes.BUYXGETY === item?.promotionType
                      ? SHARED_SVGS.FreeOfferSVG
                      : SHARED_SVGS.DiscountOfferSVG
                  }
                  width="20"
                  height="20"
                  alt="discount"
                />
                <span className="product-promotion-item-text primary-font-regular">
                  {item?.name}
                </span>
              </div>
            ))}
        </div>
      </div>
      <span className="create-order-workbook-table-dropdown-result-list-item-right">
        {isAddingNow && <TailSpin height={20} width={20} />}
        {isAlreadyAdded ? (
          <>
            <span className="create-order-workbook-table-dropdown-result-list-item-right-text primary-font-italic">
              Added
            </span>
            <div className="dot" />
          </>
        ) : (
          <></>
        )}
        {getFormattedAmount(item?.productVariants?.[0]?.price)}
      </span>
    </div>
  );
};
