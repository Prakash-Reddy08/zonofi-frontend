import React, { useContext, useLayoutEffect } from 'react';
import './ProductHeader.scss';
import { Chip } from '@mui/material';
import { Product } from './DetailsTab';
import {
  SHARED_SVGS,
  Tag,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import _ from 'lodash';
import { Image } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { OfferTooltip } from '@zonofi/seller-design-system';
import { SchemeTypes } from '@zonofi/seller-rtk-store';

interface ProductHeaderProps {
  product: Product;
  imgSize?: string;
}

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
const ProductHeader: React.FC<ProductHeaderProps> = ({ product, imgSize }) => {
  const [imageSrc, setImageSrc] = React.useState(SHARED_SVGS.DefaultProduct);
  const [isLoading, setIsLoading] = React.useState(true);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const checkImageExists = async (url: string): Promise<boolean> => {
    return true;
    try {
      const response = await fetch(url, {
        method: 'HEAD',
        cache: 'no-cache',
      });
      return (
        response.ok &&
        (response.headers.get('Content-Type')?.startsWith('image/') ?? false)
      );
    } catch {
      return false;
    }
  };

  const getModifiedImageUrl = async (url: string) => {
    if (!url || !url.trim()) return SHARED_SVGS.DefaultProduct;

    try {
      const urlObj = new URL(url);
      urlObj.searchParams.set('width', imgSize || '72');
      urlObj.searchParams.delete('height');
      const modifiedUrl = urlObj.toString();

      const imageExists = await checkImageExists(modifiedUrl);
      if (!imageExists) {
        console.warn(`Image not found or invalid: ${modifiedUrl}`);
        return SHARED_SVGS.DefaultProduct;
      }
      return modifiedUrl;
    } catch (error) {
      console.warn(`Invalid image URL: ${url}`, error);
      return SHARED_SVGS.DefaultProduct;
    }
  };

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

  const getTag = (text: string, image: string, index: number) => {
    return (
      <Tag
        key={index}
        variant="small"
        style={{
          text: theme.text.primary,
          borderColor: theme.disabledButton.background,
          backgroundColor: theme.primary,
          borderRadius: 4,
        }}
        fontSize={10}
        label={text}
        iconLeft={
          <Image
            source={{ uri: image }}
            style={{
              alignSelf: 'center',
              height: 10,
              width: 10,
              padding: 3,
            }}
          />
        }
      />
    );
  };
  useLayoutEffect(() => {
    if (product?.redirectUrl) {
      getModifiedImageUrl(product?.redirectUrl)
        .then(setImageSrc)
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, [product?.redirectUrl]);
  return (
    <div className="product-header">
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <div className="product-image">
          <img src={imageSrc} width={72} height={72} alt={product.name} />
        </div>
        <div className="product-info">
          <div className="sku-info">
            <span>SKU: {product.sku}</span>
            {product.isFreeProduct ? (
              <span className="free-product">• Free Product</span>
            ) : (
              <div className="product-header-schemes">
                •
                {[
                  ...(product?.promotions || []),
                  ...(product?.collections || []),
                ]
                  .slice(0, 2)
                  .map((item, index) => {
                    if (_.isString(item)) {
                      return item === 'isSpecial'
                        ? getTag('Special Product', SVGS.Special, index)
                        : item?.toLowerCase() === 'new'
                        ? getTag(
                            item,
                            item?.toLowerCase() === 'new'
                              ? SVGS.New
                              : SVGS.Folder,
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
              </div>
            )}
          </div>
          <h2>{product.name}</h2>
          <div className="price">{product.price}</div>
          <div className="tags">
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
                {product?.segments.map((item, index) =>
                  item ? (
                    <SegmentItem key={index} mainText={item.segmentName} />
                  ) : null
                )}
              </span>
              {product?.segments?.length > 0 && (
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

              {product.categories?.map((category) => (
                <TagItem
                  mainText={_.startCase(
                    _.toLower(category?.categoryName || '')
                  )}
                  key={category.categoryCode}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductHeader;
