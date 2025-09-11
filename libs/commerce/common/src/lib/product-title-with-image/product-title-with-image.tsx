import React, { useEffect, useState } from 'react';
import './product-title-with-image.scss';
import {
  ProductImage,
  TexWithTruncate,
  Tooltip,
  colors,
  getTagItem,
  globalStyles,
} from '@zonofi/shared';
import {
  ProductVariants,
  Scheme,
  SchemeProduct,
  SchemeTypes,
} from '@zonofi/seller-rtk-store';
import { OfferTooltip } from '@zonofi/seller-design-system';
import Popup from 'reactjs-popup';

type Product = ProductVariants | SchemeProduct;

interface ProductTitleWithImageProps {
  product?: Product;
  onClick: () => any;
  noAction?: boolean;
  filter?: any;
  customStyles?: any;
  schemeItem?: Scheme;
  titleStyles?: React.CSSProperties;
}

export const ProductTitleWithImage: React.FC<ProductTitleWithImageProps> = ({
  product,
  onClick,
  noAction,
  filter,
  customStyles,
  schemeItem,
  titleStyles,
}) => {
  const additionalOffers =
    (product && 'promotions' in product && product.promotions?.slice(2)) || [];
  const [visibleTagsCount, setVisibleTagsCount] = useState(2);

  const updateVisibleTags = () => {
    if (window.innerWidth < 1279) {
      setVisibleTagsCount(1);
    } else if (window.innerWidth >= 1280 && window.innerWidth <= 1479) {
      setVisibleTagsCount(2);
    } else {
      setVisibleTagsCount(3);
    }
  };

  useEffect(() => {
    updateVisibleTags();
    window.addEventListener('resize', updateVisibleTags);
    return () => window.removeEventListener('resize', updateVisibleTags);
  }, []);

  const segments = product?.segments || [];

  const visibleSegments = segments.slice(0, visibleTagsCount);

  const moreSegments = segments.slice(visibleTagsCount);

  const SegmentItem: React.FC<{ mainText: string }> = ({ mainText }) => {
    const backGrounds = colors.productSegmentGradients;
    const bgColor = backGrounds[mainText.length % backGrounds.length];

    return (
      <div
        className="product-segment-tag"
        style={{
          backgroundImage: `linear-gradient(90deg, ${bgColor.backgroundOne} 5.66%, ${bgColor.backgroundTwo} 93.86%)`,
        }}
      >
        <div
          style={{
            color: colors.white.color,
            fontSize: 10,
          }}
          className="font-primary"
        >
          {mainText}
        </div>
      </div>
    );
  };

  const MoreSegments: React.FC<{
    tags: { segmentName: string; segmentId: string }[];
  }> = ({ tags }) => {
    return (
      <Popup
        trigger={
          <div
            className="more-chip-tags-count font-primary"
            style={{ color: colors.white.color, zIndex: 99999999 }}
          >
            {`+ ${tags.length}`}
          </div>
        }
        on={['hover']}
        closeOnEscape
        arrow={false}
        position="bottom left"
      >
        <div
          className="more-chip-tags-popup"
          style={{ width: 'auto', minWidth: '80px' }}
        >
          {tags.map((tag, index) => (
            <SegmentItem key={index} mainText={tag.segmentName} />
          ))}
        </div>
      </Popup>
    );
  };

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
          productImage={
            (product &&
              ('assets' in product
                ? product?.assets?.[0]?.redirectUrl
                : //@ts-ignore
                  product?.assetUrl)) ||
            ''
          }
          filter={filter}
        />
      </div>
      <div className="product-title-with-image-info">
        <div className="product-title-with-image-title" style={titleStyles}>
          <div className="sku-and-facets">
            <span className="product-title-with-image-sku primary-font-regular">
              <TexWithTruncate
                title={`SKU: ${
                  product?.sku ||
                  schemeItem?.sku ||
                  JSON.parse(schemeItem?.productVariantIds || '["-"]')[0] ||
                  '-'
                }`}
                truncateValue={28}
                color="#595959"
                fontSize={11}
              />
            </span>
            {(product && 'facets' in product ? product?.facets : [])?.length !==
              0 && (
              <span className="dot-separator primary-font-regular">•</span>
            )}
            <Tooltip
              title={(product && 'facets' in product ? product?.facets : [])
                ?.map(
                  (item) =>
                    `${'facetName' in item ? item?.facetName : item?.name}: ${
                      'facetValue' in item
                        ? item?.facetValue
                        : item?.values?.[0]?.facetValue
                    }`
                )
                .join(' • ')}
            >
              <span className="primary-font-regular product-title-with-image-facets">
                {(product && 'facets' in product ? product?.facets : [])?.map(
                  (item, i, arr) => {
                    return `${
                      'facetName' in item ? item?.facetName : item?.name
                    }: ${
                      'facetValue' in item
                        ? item?.facetValue
                        : item?.values?.[0]?.facetValue
                    }${i < arr.length - 1 ? ' • ' : ''}`;
                  }
                )}
              </span>
            </Tooltip>
          </div>
          {product &&
          'promotions' in product &&
          product?.promotions?.length !== 0 ? (
            <>
              <div className="dot-separator primary-font-regular">•</div>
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
              {product && additionalOffers?.length !== 0 && (
                <span className="primary-font-regular product-title-with-image-additional-offer">
                  {`+${additionalOffers?.length}`}
                </span>
              )}
            </>
          ) : schemeItem ? (
            <OfferTooltip
              variant={
                schemeItem?.promotionType === SchemeTypes.BUYXGETY
                  ? 'Free Product'
                  : 'Discount'
              }
              promotionId={schemeItem?.id}
            />
          ) : null}
        </div>
        <span
          className={`primary-font-bold ${
            noAction ? 'product-title-text' : 'product-title-with-image-name'
          }`}
        >
          {product?.name || schemeItem?.title || '-'}
        </span>
        <span className="product-title-with-image-categories  primary-font-regular">
          {product &&
            'categories' in product &&
            product?.categories?.map(
              (item: any) =>
                item &&
                getTagItem(item['categoryName'], 20, false, false, () => null)
            )}
        </span>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <span
            className="product-title-with-image-categories  primary-font-regular"
            style={{ gap: '6px' }}
          >
            {visibleSegments.map((item, index) =>
              item ? (
                <SegmentItem key={index} mainText={item.segmentName} />
              ) : null
            )}
            {moreSegments.length > 0 && <MoreSegments tags={moreSegments} />}
          </span>
        </div>
      </div>
    </div>
  );
};
