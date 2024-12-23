import { getFormattedAmount } from '@zonofi/common';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import { OrderData } from '@zonofi/zono-money-helpers';
import React, { useEffect, useState } from 'react';
import { useOrderDetailsList } from './useOrderDetailsList';

interface OrderDetailsListProps {
  orderDetails: OrderData;
  onIncrement: (val: any) => any;
  onDecrement: (val: any) => any;
  onDelete: (val: any) => any;
  onChangeQuantity: (productVariantId: any, qty: number) => any;
  showImage: boolean;
  showPrice: boolean;
}

export const OrderDetailsList: React.FC<OrderDetailsListProps> = ({
  orderDetails,
  onIncrement,
  onDecrement,
  onDelete,
  onChangeQuantity,
  showImage,
  showPrice,
}) => {
  const { getModifiedImageUrl, quantityMap, setQuantityMap } =
    useOrderDetailsList(orderDetails);

  return orderDetails?.lines?.map((item, index) => {
    return (
      <div className="order-details-line-item-root" key={index}>
        <div className="order-details-line-item">
          <div className="order-details-line-item-container">
            {showImage ? (
              <img
                src={
                  item?.productImage
                    ? getModifiedImageUrl(item?.productImage)
                    : SVGS.DefaultProduct
                }
                className="line-item-default-img"
                style={{
                  width: 65,
                  height: 65,
                }}
                alt=""
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = SVGS.DefaultProduct;
                }}
              />
            ) : (
              <></>
            )}
            <div className="order-details-line-item-container-info">
              <span className=" font-primary-semibold">{item?.title}</span>
              {showPrice && (
                <span className=" font-primary-semibold">
                  {false ? (
                    <div className="catalog-list-item-info-price-container">
                      <span className="catalog-list-item-info-price-container-striked">
                        {getFormattedAmount(item?.price ?? 0) ?? 0}
                      </span>
                      {getFormattedAmount(item?.newPrice ?? 0) ?? 0}
                    </div>
                  ) : (
                    getFormattedAmount(item?.price ?? 0) ?? 0
                  )}
                </span>
              )}
            </div>
          </div>
          <div className="catalog-list-item-qty-root">
            <div className="catalog-list-item-qty-selector-container">
              <img
                src={SVGS.DeleteRed}
                onClick={() => onDelete(item?.productVariantId)}
              />
              <div className="catalog-list-item-qty-selector font-primary-semibold">
                <img
                  src={SVGS.MinusPrimaryCyan}
                  onClick={() => onDecrement(item?.productVariantId)}
                />
                {item?.isLoading ? (
                  <div className="catalog-list-item-qty-selector-loader">
                    <LoadingSpinner size={15} />
                  </div>
                ) : (
                  <input
                    className="catalog-list-item-qty-selector-input"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*[.,]?[0-9]+"
                    key={item?.productVariantId}
                    onKeyDown={(e) => {
                      e.key === 'Enter' &&
                        onChangeQuantity(
                          item?.productVariantId,
                          //@ts-ignore
                          quantityMap[item?.poFileLineId || item?.orderLineId]
                        );
                    }}
                    onBlur={() =>
                      onChangeQuantity(
                        item?.productVariantId,
                        //@ts-ignore
                        quantityMap[item?.poFileLineId || item?.orderLineId]
                      )
                    }
                    onChange={(e) => {
                      if (!isNaN(Number(e.target.value))) {
                        let initialQuantiyMap = quantityMap;
                        if (item?.poFileLineId) {
                          initialQuantiyMap[item?.poFileLineId] = Number(
                            e.target.value
                          );
                        } else {
                          //@ts-ignore
                          initialQuantiyMap[item?.orderLineId] = Number(
                            e.target.value
                          );
                        }
                        setQuantityMap({ ...initialQuantiyMap });
                      }
                    }}
                    //@ts-ignore
                    value={quantityMap[item?.poFileLineId || item?.orderLineId]}
                  />
                )}
                <img
                  src={SVGS.PlusPrimaryCyan}
                  onClick={() => onIncrement(item?.productVariantId)}
                />
              </div>
            </div>
            <span className="catalog-list-item-qty-total font-primary-semibold">
              {getFormattedAmount(item?.discountedTotal)}
            </span>
          </div>
        </div>
        {item?.moqError && (
          <span className="catalog-list-item-container-moq-error font-primary">
            Qty cannot be less than MOQ
          </span>
        )}
      </div>
    );
  });
};
