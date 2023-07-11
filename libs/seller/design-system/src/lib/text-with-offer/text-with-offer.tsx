import { View, Text, TouchableOpacity } from 'react-native';
import React, { useContext } from 'react';
import OfferTooltip from '../offer-tooltip/offer-tooltip';
import { ThemeContext } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface TextWithOfferProps {
  text: string;
  promotionId: number;
}

export const TextWithOffer: React.FC<TextWithOfferProps> = ({
  text,
  promotionId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
      }}
    >
      <Text
        style={{
          fontSize: 16,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      >
        {text}
      </Text>
      {promotionId !== 0 ? (
        <OfferTooltip variant={'Offer Applied'} promotionId={promotionId} />
      ) : null}
    </View>
  );
};

export default TextWithOffer;
