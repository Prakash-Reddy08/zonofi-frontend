import React from 'react';
import './catalog-list.scss';
import { getFormattedAmount } from '@zonofi/common';
import { SVGS } from '@zonofi/zono-money-design-system';
import { useCatalogList } from './useCatalogList';
import { SchemeTypes } from '@zonofi/zono-money-store';

export const CatalogList: React.FC = () => {
  const { products } = useCatalogList();
  return (
    <div className="catalog-list">
      {products?.map((item, index) => {
        return (
          <div className="catalog-list-item" key={index}>
            <div className="catalog-list-item-info-container">
              <img src={item?.image} className="catalog-list-item-img" />
              <div className="catalog-list-item-info">
                <span className=" font-primary-semibold">{item?.name}</span>
                {item?.tags?.length !== 0 && (
                  <span>
                    {item?.tags?.map((j) => {
                      return <span>{j}</span>;
                    })}
                  </span>
                )}
                <span className=" font-primary-semibold">
                  {getFormattedAmount(item?.price)}
                </span>
                {item?.promotions && item?.promotions?.length !== 0 && (
                  <div className="catalog-list-item-promotion">
                    <img src={SVGS.DiscountIcon} />
                    <span className="catalog-list-item-promotion-text font-primary-semibold">
                      {item?.promotions?.[0]?.promotionType ===
                      SchemeTypes.BUYXGETY
                        ? `Buy ${item?.promotions?.[0]?.minQtyASC} Qty, get ${item?.promotions?.[0]?.freeQtyASC} free`
                        : `Buy ${item?.promotions?.[0]?.minQtyASC} Qty, get ${item?.promotions?.[0]?.discount} % off`}
                    </span>
                  </div>
                )}
              </div>
            </div>
            {index === 1 ? (
              <div className="catalog-list-item-qty-selector font-primary-semibold">
                <img src={SVGS.MinusPrimaryCyan} />
                <span>10</span>
                <img src={SVGS.PlusPrimaryCyan} />
              </div>
            ) : (
              <div className="catalog-list-item-add-to-cart font-primary-semibold">
                <span>Add</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
