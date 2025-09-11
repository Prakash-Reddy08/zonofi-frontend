import React, { useState, useEffect, useContext } from 'react';
import './product-title-with-image.scss';
import {
  ProductImage,
  TexWithTruncate,
  getTagItem,
  colors,
  ThemeContext,
  CustomBeacon,
  globalStyles,
} from '@zonofi/shared';
import {
  Facet,
  getActiveTourTooltipIndex,
  getIsTourActive,
  ProductVariants,
  SchemeTypes,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { OfferTooltip } from '@zonofi/seller-design-system';
import Popup from 'reactjs-popup';
import _, { isEmpty } from 'lodash';
import CategoriesModal from '../products-list/components/categories-modal';

interface ProductTitleWithImageProps {
  product: ProductVariants;
  onClick: () => any;
  productIndex?: number;
  variantIndex?: number;
}

export const ProductTitleWithImage: React.FC<ProductTitleWithImageProps> = ({
  product,
  onClick,
  productIndex,
  variantIndex,
}) => {
  const additionalOffers = product?.promotions?.slice(2);

  // **Determine how many tags to show based on screen width**
  const [visibleTagsCount, setVisibleTagsCount] = useState(2);

  // const updateVisibleTags = () => {
  //   setVisibleTagsCount(window.innerWidth < 1279 ? 1 : 2);
  // };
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

  const categories = product?.categories || [];
  const segments = product?.segments || [];
  const visibleTags = categories.slice(0, visibleTagsCount);
  const visibleSegments = segments.slice(0, visibleTagsCount);

  const moreTags = categories.slice(visibleTagsCount);
  const moreSegments = segments.slice(visibleTagsCount);

  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);

  return (
    <div className="product-title-with-image" onClick={onClick}>
      <div className="proImage">
        <ProductImage
          productImage={product?.assets?.[0]?.redirectUrl}
          size="600"
        />
      </div>
      <div className="product-title-with-image-info">
        <span className="product-title-with-image-name primary-font-semibold">
          {product?.name}
        </span>
        <div className="product-title-with-image-title">
          <div className="sku-and-facets">
            <span className="product-title-with-image-sku  primary-font-regular">
              <TexWithTruncate
                title={`SKU: ${product?.sku}`}
                truncateValue={28}
                color="#595959"
                fontSize={12}
              />
            </span>
            {product?.facets?.length !== 0 && (
              <span className="product-title-with-image-sku-dot">•</span>
            )}
            <span className="primary-font-regular product-title-with-image-facets">
              {product?.facets?.map((item: Facet, i) => {
                return `${item?.name}: ${item?.values?.[0]?.facetValue} ${
                  i < (product?.facets || [])?.length - 1 ? '• ' : ''
                }`;
              })}
            </span>
          </div>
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
          {product?.segments && product?.segments?.length > 0 && (
            <div
              style={{
                width: 2,
                height: 20,
                backgroundColor: '#D9D9D9',
                marginLeft: 8,
                marginRight: 8,
                display: 'inline-block',
              }}
            />
          )}

          <span
            className="product-title-with-image-categories  primary-font-regular"
            style={{ gap: '4px' }}
          >
            {/* {product?.categories?.map(
            (item: any) =>
              item &&
              getTagItem(item['categoryName'], 20, false, false, () => null)
          )} */}

            {isEmpty(visibleTags) && (
              <CategoriesModal productId={product?.productId || 0} />
            )}

            {visibleTags.map((item, index) =>
              item ? (
                <TagItem
                  key={index}
                  mainText={_.startCase(_.toLower(item.categoryName))}
                />
              ) : null
            )}

            {moreTags.length > 0 && <MoreCategories tags={moreTags} />}
          </span>
        </div>
      </div>
      {activeTourTooltipIndex === 1 &&
        isTourActive &&
        productIndex === 0 &&
        variantIndex === 0 && (
          <CustomBeacon style={{ top: '25%', left: '80%' }} />
        )}
    </div>
  );
};

// **Single Tag Component**
const TagItem: React.FC<{ mainText: string }> = ({ mainText }) => {
  const backGrounds = colors.productTagColors;
  const bgColor = backGrounds[mainText.length % backGrounds.length];
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className="tag-item"
      style={{
        backgroundColor: bgColor.background,
        padding: '2px 4px',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <span
        style={{
          color: bgColor?.color ?? colors.white.color,
          fontSize: 10,
          ...theme.fontConfig.regular,
        }}
      >
        {mainText}
      </span>
    </div>
  );
};

const SegmentItem: React.FC<{ mainText: string }> = ({ mainText }) => {
  const backGrounds = colors.productSegmentGradients;
  const bgColor = backGrounds[mainText.length % backGrounds.length];
  const { theme } = useContext(ThemeContext);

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
          ...theme.fontConfig.regular,
        }}
      >
        {mainText}
      </div>
    </div>
  );
};

// **Popup for More Categories**
const MoreCategories: React.FC<{ tags: { categoryName: string }[] }> = ({
  tags,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <Popup
      trigger={
        <div
          className="more-chip-tags-count"
          style={{
            ...theme.fontConfig.regular,
            color: theme.text.primary,
            zIndex: 99999999,
          }}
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
          <TagItem key={index} mainText={tag.categoryName} />
        ))}
      </div>
    </Popup>
  );
};

const MoreSegments: React.FC<{
  tags: { segmentName: string; segmentId: string }[];
}> = ({ tags }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <Popup
      trigger={
        <div
          className="more-chip-tags-count"
          style={{
            ...theme.fontConfig.regular,
            color: theme.text.primary,
            zIndex: 99999999,
          }}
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
