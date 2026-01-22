import React, { useContext } from 'react';
import {
  CustomPopUp,
  ProductImage,
  SHARED_SVGS,
  ThemeContext,
  Tooltip,
  colors,
  globalStyles,
  SegmentTag,
} from '@zonofi/shared';
import { DiscountDetailsBelowSKU } from '../discount-details-below-sku/discount-details-below-sku';
import {
  Asset,
  FacetValues,
  LineDiscount,
  useGetIsUserPermitted,
  ProductSegment,
} from '@zonofi/seller-rtk-store';
import { titleTruncate } from '@zonofi/common';

/* eslint-disable-next-line */
interface OrderDataLine {
  sequence: string | number;
  orderId?: number;
  orderLineId?: number;
  poFileLineId?: string;
  skuCode: string;
  title: string;
  moq: number;
  quantity: number;
  price: number;
  newPrice: number;
  total: number;
  newQty: number;
  productVariantId: number;
  deleted: boolean;
  isEdited: boolean;
  uploadedProductName?: string;
  uploadedQty?: number;
  uploadedQuantity?: number;
  packSize?: number;
  promotionNames: Array<string>;

  discountedPrice: number;
  discountedTotal: number;
  promotionIds: string[];
  // discountType?: DiscountType;
  discount?: number;
}

export interface SkuNameOrderDetailsProps {
  text: string;
  promotionId: number;
  textOverflowLimit?: number;
  uploadedProductName: string;
  productVariantId?: number;
  promotionName: string;
  updateDiscount: (data: DiscountPayloadData) => void;
  isEdit: boolean;
  discountDetails: DiscountDetails | undefined;
  assets?: Asset[];
  facets?: FacetValues[];
  segments?: ProductSegment[];
}

export interface DiscountDetails {
  oldPrice: number;
  newPrice: number;
  quantity: number;
  discount: number | undefined;
  lineDiscount?: LineDiscount;
}

export interface DiscountPayloadData {
  discount: number;
  discountType: 'percent' | 'direct';
}

export const SkuNameOrderDetails: React.FC<SkuNameOrderDetailsProps> = ({
  text,
  promotionId,
  textOverflowLimit = 20,
  uploadedProductName,
  productVariantId,
  promotionName,
  updateDiscount,
  isEdit,
  discountDetails,
  assets,
  facets,
  segments,
}) => {
  const currentTheme = useContext(ThemeContext);

  const isUserAllowedToEditDiscount = useGetIsUserPermitted([
    'sales_order_price_edit',
  ]);

  const { theme } = currentTheme;
  const productName = () => {
    return text?.length > textOverflowLimit ? (
      <CustomPopUp
        icon={
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontWeight: 500,
              color: theme.text.primary,
              padding: 0,
              margin: 0,
              whiteSpace: 'nowrap',
            }}
            className="comms-font-size-regular"
          >
            {titleTruncate(text ?? '-', 20)}
          </span>
        }
        arrow={true}
        // color={'#FFFFFF'}
        event={'hover'}
        padding="0px"
        // border={{
        //   borderRadius: 6,
        // }}
        content={
          <div
            style={{
              maxWidth: 220,
              padding: '8px 10px',
              borderRadius: 6,
              backgroundColor: '#FFF',
              border: '1px solid #f9f9f9',
              boxSizing: 'border-box',
              boxShadow: 'rgba(0, 0, 0, 0.1) 0px 2px 4px',
            }}
          >
            <span
              // id="generic-table-cell-text"
              className="comms-font-size-regular"
              style={{
                color: colors.black.color,
                ...theme.fontConfig.regular,
                fontSize: '12px',
                whiteSpace: 'normal',
              }}
            >
              {text}
            </span>
          </div>
        }
      />
    ) : (
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontWeight: 500,
          color: theme.text.primary,
          padding: 0,
          margin: 0,
          whiteSpace: 'nowrap',
        }}
        className="comms-font-size-regular"
      >
        {text}
      </span>
    );
  };
  const productNameUnmapped = () => {
    return (
      <span
        style={{
          ...theme.fontConfig.regular,
          color: '#DD360C',
          padding: 0,
          margin: 0,
          marginBottom: 3,
          whiteSpace: 'nowrap',
        }}
        className="comms-font-size-regular"
      >
        Unmapped
      </span>
    );
  };
  const parsedText = () => {
    return (
      <>
        <CustomPopUp
          icon={
            <span
              style={{
                ...theme.fontConfig.regular,
                padding: 0,
                margin: 0,
                color: '#808285',
                whiteSpace: 'nowrap',
                fontStyle: 'italic',
                fontSize: 12,
              }}
              className="comms-font-size-small"
            >
              {titleTruncate(`Parsed: ${uploadedProductName}`, 20)}
            </span>
          }
          arrow={true}
          color={'#9399B0'}
          event={'hover'}
          content={
            <span
              style={{
                color: colors.white.color,
                ...theme.fontConfig.regular,
                fontStyle: 'italic',

                fontSize: 12,
              }}
              id="generic-table-cell-text"
              className="comms-font-size-small"
            >
              {uploadedProductName}
            </span>
          }
          padding={'10px'}
          border={{
            borderRadius: 3,
          }}
        />
        {/* <span
          style={{
            ...theme.fontConfig.regular,
            padding: 0,
            margin: 0,
            color: '#808285',
            whiteSpace: 'nowrap',
          }}
          className="comms-font-size-small"
        >
          {titleTruncate(`Parsed: ${uploadedProductNLineDiscoame}` ?? '', 20)}
        </span> */}
      </>
    );
  };
  const promotionNameRender = () => {
    return (
      <span
        style={{
          ...theme.fontConfig.regular,
          padding: 0,
          margin: 0,
          color: '#5B3EF4',
          whiteSpace: 'nowrap',
          display: 'flex',
          alignItems: 'center',
          marginRight: 4,
        }}
        className="comms-font-size-small"
      >
        <img
          src={SHARED_SVGS.PromotionPurplePath}
          style={{
            height: 14,
            color: '#5B3EF4',
            width: 14,
            marginRight: 4,
            transform: 'translateY(1px)',
          }}
        />
        {promotionName}
      </span>
    );
  };

  // Added handleRemoveDiscount function to remove the discount
  const handleRemoveDiscount = () => {
    updateDiscount({
      discountType: 'direct',
      discount: 0,
    });
  };

  const handleApplyDiscount = (data: DiscountPayloadData) => {
    updateDiscount({
      discountType: data.discountType,
      discount: data.discount,
    });
  };
  return (
    // <div>
    //   <div>
    //     <ProductImage productImage={assets?.[0]?.redirectUrl} />
    //   </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      {productVariantId ? productName() : productNameUnmapped()}

      {uploadedProductName && parsedText()}
      <Tooltip
        title={facets
          ?.map((item) => `${item?.facet?.name}: ${item?.name}`)
          .join(' • ')}
      >
        <span className="primary-font-regular product-title-with-image-facets">
          {facets?.map((item, i, arr) => {
            return `${item?.facet?.name}: ${item?.name}${i < arr.length - 1 ? ' • ' : ''}`;
          })}
        </span>
      </Tooltip>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 0,
        }}
      >
        {promotionName && promotionNameRender()}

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

        {discountDetails && isUserAllowedToEditDiscount && (
          <DiscountDetailsBelowSKU
            handleApplyDiscount={handleApplyDiscount}
            handleRemoveDiscount={handleRemoveDiscount} // Added prop to pass handleRemoveDiscount
            discountDetails={discountDetails}
          />
        )}
      </div>
    </div>
    // </div>
  );
};

export default SkuNameOrderDetails;
