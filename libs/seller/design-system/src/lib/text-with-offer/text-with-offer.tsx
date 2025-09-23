import { View, Text } from 'react-native';
import React, { useContext } from 'react';
import OfferTooltip from '../offer-tooltip/offer-tooltip';
import {
  CustomPopUp,
  ProductImage,
  ThemeContext,
  Tooltip,
  colors,
  SegmentTag,
  globalStyles,
} from '@zonofi/shared';
import { DiscountDetailsBelowSKU } from '../discount-details-below-sku/discount-details-below-sku';
import {
  DiscountDetails,
  DiscountPayloadData,
} from '../sku-name-order-details/sku-name-order-details';
import { titleTruncate } from '@zonofi/common';
import {
  CatalogueView,
  ConfigModule,
  FacetValues,
  ProductSegment,
  getWorkspaceId,
  useAppSelector,
  useLazyGetConfigDetailsQuery,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface TextWithOfferProps {
  text: string;
  promotionId: number;
  textOverflowLimit?: number;
  updateDiscount?: (data: DiscountPayloadData) => void;
  discountDetails?: DiscountDetails | undefined;
  assetUrl?: string;
  facets?: FacetValues[];
  segments: ProductSegment[];
}

export const TextWithOffer: React.FC<TextWithOfferProps> = ({
  text,
  promotionId,
  textOverflowLimit = 20,
  updateDiscount,
  discountDetails,
  assetUrl,
  facets,
  segments,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const handleApplyDiscount = (data: DiscountPayloadData) => {
    updateDiscount &&
      updateDiscount({
        discountType: data.discountType,
        discount: data.discount,
      });
  };

  const [getConfigAPI, getConfigAPIResponse] = useLazyGetConfigDetailsQuery();
  const showImage = React.useMemo(() => {
    if (getConfigAPIResponse?.isSuccess && getConfigAPIResponse?.data) {
      if (
        getConfigAPIResponse?.data?.config?.catalogueView &&
        getConfigAPIResponse?.data?.config?.catalogueView !==
          CatalogueView.ListView
      ) {
        return true;
      }
    }
    return false;
  }, [getConfigAPIResponse]);
  const workspaceId = useAppSelector(getWorkspaceId);

  React.useEffect(() => {
    getConfigAPI({
      workspaceId: workspaceId,
      module: ConfigModule.CATALOGUE,
      rollback: false,
    });
  }, []);

  return (
    // <div style={{ display: 'flex', flexDirection: 'row' }}>
    /* {showImage && (
        <div style={{ marginRight: 4 }}>
          <ProductImage productImage={assetUrl} />
        </div>
      )} */
    <View
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {text?.length > textOverflowLimit ? (
        <CustomPopUp
          icon={
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
                padding: 0,
                margin: 0,
                marginBottom: 3,
              }}
              nativeID="generic-table-cell-text"
            >
              {titleTruncate(text ?? '-', 20)}
            </Text>
          }
          arrow={true}
          color={'#9399B0'}
          event={'hover'}
          content={
            <span
              style={{
                color: colors.white.color,
                ...theme.fontConfig.regular,
              }}
              id="generic-table-cell-text"
            >
              {text}
            </span>
          }
          padding={'10px'}
          border={{
            borderRadius: 3,
          }}
        />
      ) : (
        <Text
          style={{
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 16,
            padding: 0,
            margin: 0,
            marginBottom: 3,
          }}
          nativeID="generic-table-cell-text"
        >
          {text}
        </Text>
      )}
      <Tooltip
        title={facets
          ?.map((item) => `${item?.facet?.name}: ${item?.name}`)
          .join(' • ')}
      >
        <span className="primary-font-regular product-title-with-image-facets">
          {facets?.map((item, i, arr) => {
            return `${item?.facet?.name}: ${item?.name}${
              i < arr.length - 1 ? ' • ' : ''
            }`;
          })}
        </span>
      </Tooltip>
      {promotionId !== 0 ? (
        <OfferTooltip variant={'Offer Applied'} promotionId={promotionId} />
      ) : null}

      {segments && segments?.length > 0 && (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.alignItemsCenter,
            gap: '6px',
          }}
        >
          {segments?.map((item, index) => (
            <SegmentTag key={index} mainText={item.segmentName} />
          ))}
        </div>
      )}
      {/* {isEdit && ( */}
      {discountDetails && (
        <DiscountDetailsBelowSKU
          handleApplyDiscount={handleApplyDiscount}
          discountDetails={discountDetails}
        />
      )}
      {/* )} */}
    </View>
    // </div>
  );
};

export default TextWithOffer;
