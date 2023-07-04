import { View, Text, TouchableOpacity } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
 // eslint-disable-next-line
import { OfferTooltip } from '@zonofi/commerce-masters-stack';

interface Props {
    text: string;
    promotionId?: number;
}
export const TextWidthOfferTooltip = (props: Props) => {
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
          {props.text}
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: 'rgba(79, 158, 82, 0.1)',
            borderRadius: 2,
            width: '30%',
          }}
        >
          {props?.promotionId && (
            <OfferTooltip offerApplied={true} promotionId={props.promotionId} />
           )}
      </TouchableOpacity>
    </View>
  );
};

