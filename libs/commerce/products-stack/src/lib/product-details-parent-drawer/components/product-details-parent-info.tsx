import { SVGS, getTag } from '@zonofi/commerce-design-system';
import { getFormattedAmount } from '@zonofi/common';
import { OfferTooltip } from '@zonofi/seller-design-system';
import { Facet, ProductVariants, SchemeTypes } from '@zonofi/seller-rtk-store';
import { ProductImage, Tag, getTagItem } from '@zonofi/shared';
import { isString } from 'lodash';
import React from 'react';

export const ProductDetailsParentInfo: React.FC<{
  product: ProductVariants;
}> = ({ product }) => {
  const getTag = (text: string, image: string, index: number) => {
    return (
      <Tag
        key={index}
        variant="small"
        fontSize={10}
        label={text}
        iconLeft={<img src={image} />}
        style={{
          text: '',
          borderColor: '',
          backgroundColor: '',
          borderRadius: 4,
        }}
      />
    );
  };

  return (
    <div className="product-details-parent-drawer-info">
      <div className="product-details-parent-drawer-info-img">
        <ProductImage
          productImage={
            (product &&
              ('assets' in product
                ? product?.assets?.[0]?.redirectUrl
                : //@ts-ignore
                  product?.assetUrl)) ||
            ''
          }
          size="70"
        />
      </div>
      <div className="product-details-parent-drawer-info-details">
        <div className="product-details-parent-drawer-info-details-sku">
          <span className="seller-font-size-small">SKU: {product?.sku}</span>
          {[...(product?.promotions || []), ...(product?.collections || [])]
            .slice(0, 2)
            .map((item, index) => {
              if (isString(item)) {
                return item === 'isSpecial'
                  ? getTag('Special Product', SVGS.Special, index)
                  : item?.toLowerCase() === 'new'
                    ? getTag(
                        item,
                        item?.toLowerCase() === 'new' ? SVGS.New : SVGS.Folder,
                        index
                      )
                    : null;
              } else
                return (
                  <OfferTooltip
                    variant={
                      item?.promotionType === SchemeTypes.BUYXGETY
                        ? 'Free Product'
                        : 'Discount'
                    }
                    text={item?.name}
                    promotionId={item?.id}
                  />
                );
            })}
        </div>
        <span className="primary-font-semibold">{product?.name}</span>
        <span className="primary-font-regular product-title-with-image-facets">
          {product?.facets?.map((item: Facet, i) => {
            return `${item?.name}: ${item?.values?.[0]?.facetValue} ${
              i < (product?.facets || [])?.length - 1 ? '• ' : ''
            }`;
          })}
        </span>
        <span>
          {product?.categories?.map(
            (item: any) =>
              item &&
              getTagItem(item['categoryName'], 20, false, false, () => null)
          )}
        </span>
        <span className="primary-font-semibold">
          {getFormattedAmount(product?.price / 100)}
        </span>
      </div>
    </div>
  );
};
