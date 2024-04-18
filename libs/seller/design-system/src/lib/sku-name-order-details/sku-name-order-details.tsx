import { View, Text, TouchableOpacity, Image } from 'react-native';
import React, { useContext } from 'react';
import OfferTooltip from '../offer-tooltip/offer-tooltip';
import {
  CustomPopUp,
  ThemeContext,
  colors,
  titleTruncate,
} from '@zonofi/shared';
import { Z_SVGS } from '../assets';
import { COMMS_SVGS } from '@zonofi/communication-components';

/* eslint-disable-next-line */
export interface SkuNameOrderDetailsProps {
  text: string;
  promotionId: number;
  textOverflowLimit?: number;
  uploadedProductName: string;
  productVariantId?: number;
  promotionName: string;
}

export const SkuNameOrderDetails: React.FC<SkuNameOrderDetailsProps> = ({
  text,
  promotionId,
  textOverflowLimit = 20,
  uploadedProductName,
  productVariantId,
  promotionName,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const productName = () => {
    return text?.length > textOverflowLimit ? (
      <CustomPopUp
        icon={
          <div
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              padding: 0,
              margin: 0,
            }}
          >
            {titleTruncate(text ?? '-', 20)}
          </div>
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
      <div
        style={{
          color: theme.text.primary,
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          fontSize: 16,
          padding: 0,
          margin: 0,
          marginBottom: 3,
        }}
      >
        {text}
      </div>
    );
  };
  const productNameUnmapped = () => {
    return (
      <div
        style={{
          color: '#DD360C',
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          fontSize: 16,
          padding: 0,
          margin: 0,
          marginBottom: 3,
        }}
      >
        Unmapped
      </div>
    );
  };
  const parsedText = () => {
    return (
      <div
        style={{
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          padding: 0,
          margin: 0,
          color: '#808285',
          fontSize: 12,
        }}
      >
        {' '}
        {titleTruncate(`Parsed: ${uploadedProductName}` ?? '', 20)}
      </div>
    );
  };
  const promotionNameRender = () => {
    return (
      <div
        style={{
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          padding: 0,
          margin: 0,
          color: '#5B3EF4',
          fontSize: 12,
        }}
      >
        {' '}
        <COMMS_SVGS.PromotionPurple
          style={{ height: 10, color: '#5B3EF4', width: 10, marginRight: 4 }}
        />
        {promotionName}
      </div>
    );
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {productVariantId ? productName() : productNameUnmapped()}
      {uploadedProductName && parsedText()}
      {promotionName && promotionNameRender()}
    </div>
  );
};

export default SkuNameOrderDetails;
