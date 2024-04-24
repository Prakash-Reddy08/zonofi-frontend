import { View, Text, TouchableOpacity } from 'react-native';
import React, { useContext } from 'react';
import OfferTooltip from '../offer-tooltip/offer-tooltip';
import {
  CustomPopUp,
  ThemeContext,
  colors,
  titleTruncate,
} from '@zonofi/shared';

/* eslint-disable-next-line */
export interface TextWithOfferProps {
  text: string;
  promotionId: number;
  textOverflowLimit?: number;
}

export const TextWithOffer: React.FC<TextWithOfferProps> = ({
  text,
  promotionId,
  textOverflowLimit = 20,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        display: 'flex',
        flexDirection: 'column',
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
      {promotionId !== 0 ? (
        <OfferTooltip variant={'Offer Applied'} promotionId={promotionId} />
      ) : null}
    </View>
  );
};

export default TextWithOffer;
