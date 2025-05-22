import React from 'react';
import './product-title-with-image.scss';
import { ProductImage, TexWithTruncate, getTagItem } from '@zonofi/shared';
import { ProductVariants, SchemeTypes } from '@zonofi/seller-rtk-store';
import { OfferTooltip } from '@zonofi/seller-design-system';

interface ProductTitleWithImageProps {
  product: ProductVariants;
  onClick: () => any;
  noAction?: boolean;
  filter?: any;
  customStyles?: any;
}

export const ProductTitleWithImage: React.FC<ProductTitleWithImageProps> = ({
  product,
  onClick,
  noAction,
  filter,
  customStyles,
}) => {
  const additionalOffers = product?.promotions?.slice(2);
  return (
    <div
      className={
        onClick()
          ? 'product-title-with-image'
          : 'product-title-with-image-not-clickable'
      }
      style={{ ...(customStyles ? customStyles : {}) }}
      onClick={onClick}
    >
      <div className="proImage">
        <ProductImage
          productImage={product?.assets?.[0]?.redirectUrl}
          filter={filter}
        />
      </div>
      <div className="product-title-with-image-info">
        <div className="product-title-with-image-title">
          <span className="product-title-with-image-sku  primary-font-regular">
            <TexWithTruncate
              title={`SKU: ${product?.sku ?? '-'}`}
              truncateValue={28}
              color="#595959"
              fontSize={11}
            />
          </span>
          {product?.promotions?.length !== 0 ? (
            <>
              <div className="dot" />
              {product?.promotions?.slice(0, 2)?.map((item) => {
                return (
                  <OfferTooltip
                    variant={
                      item?.promotionType === SchemeTypes.BUYXGETY
                        ? 'Free Product'
                        : 'Discount'
                    }
                    text={
                      item?.name
                      // item?.promotionType === SchemeTypes.BUYXGETY
                      //   ? `Buy ${item?.minQtyASC} Qty, get ${item?.freeQtyASC} free`
                      //   : `Buy ${item?.minQtyASC} Qty, get ${item?.discount} % off`
                    }
                    promotionId={item?.id}
                  />
                );
              })}
              {additionalOffers?.length !== 0 && (
                <span className="primary-font-regular product-title-with-image-additional-offer">
                  {`+${additionalOffers?.length}`}
                </span>
              )}
            </>
          ) : null}
        </div>
        <span
          className={`primary-font-bold ${
            noAction ? 'product-title-text' : 'product-title-with-image-name'
          }`}
        >
          {product?.name ?? '-'}
        </span>
        <span className="product-title-with-image-categories  primary-font-regular">
          {product?.categories?.map(
            (item: any) =>
              item &&
              getTagItem(item['categoryName'], 20, false, false, () => null)
          )}
        </span>
      </div>
    </div>
  );
};
