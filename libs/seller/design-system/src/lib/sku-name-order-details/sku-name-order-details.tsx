import { View, Text, TouchableOpacity, Image } from 'react-native';
import React, { ReactElement, useContext, useRef, useState } from 'react';
import OfferTooltip from '../offer-tooltip/offer-tooltip';
import {
  CustomPopUp,
  SHARED_SVGS,
  ThemeContext,
  colors,
  titleTruncate,
} from '@zonofi/shared';
import DiscountPopupNew from '../discount-pop-up/discount-pop-up';
import { Svg } from 'react-native-svg';
import { Button, SvgIcon } from '@mui/material';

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
  discountDetails: DiscountDetails;
}

export interface DiscountDetails {
  oldPrice: number;
  newPrice: number;
  quantity: number;
  discount: number | undefined;
  lineDetails: OrderDataLine;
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
}) => {
  const currentTheme = useContext(ThemeContext);
  const [discountPopupOpen, setDiscountPopupOpen] = useState(false);
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log('click is happening', anchorEl);
    setAnchorEl(event.currentTarget);
    setDiscountPopupOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setDiscountPopupOpen(false);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  const { theme } = currentTheme;
  const productName = () => {
    return text?.length > textOverflowLimit ? (
      <CustomPopUp
        icon={
          <span
            style={{
              ...theme.fontConfig.regular,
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
        color={'#9399B0'}
        event={'hover'}
        content={
          <span
            style={{
              color: colors.white.color,
              ...theme.fontConfig.regular,
            }}
            id="generic-table-cell-text"
            className="comms-font-size-regular"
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
      <span
        style={{
          ...theme.fontConfig.regular,
          color: theme.text.primary,
          padding: 0,
          margin: 0,
          marginBottom: 3,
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
              {titleTruncate(`Parsed: ${uploadedProductName}` ?? '', 20)}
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
          {titleTruncate(`Parsed: ${uploadedProductName}` ?? '', 20)}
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
        }}
        className="comms-font-size-small"
      >
        <img
          src={SHARED_SVGS.PromotionPurple}
          style={{
            height: 10,
            color: '#5B3EF4',
            width: 10,
            marginRight: 4,
            transform: 'translateY(1px)',
          }}
        />
        {promotionName}
      </span>
    );
  };

  const discountRender = () => {
    let isDiscountApplied = false;
    console.log(discountDetails.lineDetails, 'LINE DETAILS');
    if (
      discountDetails.lineDetails.discountedPrice !==
      discountDetails.lineDetails.price
    ) {
      isDiscountApplied = true;
    }
    if (!isDiscountApplied)
      return (
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <Button
            style={{
              ...theme.fontConfig.regular,
              padding: 0,
              margin: 0,
              color: '#0067FF',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              justifyContent: 'flex-start',
            }}
            className="comms-font-size-small"
            onClick={handleClick}
          >
            <SvgIcon
              viewBox={SHARED_SVGS.PromotionPurple}
              color={'inherit'}
              htmlColor="#5B3EF4"
              style={{
                height: 10,
                fill: '#5B3EF4',
                color: '#5B3EF4',
                width: 10,
                marginRight: 4,
                // transform: 'translateY(1px)',
              }}
            />
            Add Discount
          </Button>
        </div>
      );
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
          cursor: 'pointer',
        }}
        className="comms-font-size-small"
        onClick={handleClick}
      >
        <Svg
          viewBox={SHARED_SVGS.PromotionPurple}
          color={'#5B3EF4'}
          style={{
            height: 10,
            // fil: '#5B3EF4',
            width: 10,
            marginRight: 4,
            // transform: 'translateY(1px)',
          }}
        />
        Inline Discount applied
        <SvgIcon
          viewBox={SHARED_SVGS.PromotionPurple}
          color={'inherit'}
          htmlColor="#5B3EF4"
          style={{
            height: 10,
            fill: '#5B3EF4',
            color: '#5B3EF4',
            width: 10,
            marginRight: 4,
            // transform: 'translateY(1px)',
          }}
        />
        Edit
      </span>
    );
  };

  const nameRef = useRef(null);

  const handleApplyDiscount = (data: DiscountPayloadData) => {
    updateDiscount({
      discountType: data.discountType,
      discount: data.discount,
    });
  };
  return (
    <div ref={nameRef} style={{ display: 'flex', flexDirection: 'column' }}>
      {productVariantId ? productName() : productNameUnmapped()}

      {discountPopupOpen && (
        <DiscountPopupNew
          setDiscountPopupOpen={() => {
            setDiscountPopupOpen(false);
          }}
          discountPopupOpen={discountPopupOpen}
          handleClose={handleClose}
          handleApplyDiscount={handleApplyDiscount}
          discountDetails={discountDetails}
          anchorEl={anchorEl}
          id={id}
        ></DiscountPopupNew>
      )}
      {uploadedProductName && parsedText()}
      {promotionName && promotionNameRender()}
      {isEdit && discountRender()}
    </div>
  );
};

export default SkuNameOrderDetails;
