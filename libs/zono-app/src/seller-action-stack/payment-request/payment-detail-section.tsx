import { colors, globalStyles } from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';
import { Text } from '../../common';

interface PaymentDetailSectionProps {
  title: string;
  subtitle?: string;
}

export const PaymentDetailSection: React.FC<PaymentDetailSectionProps> = ({
  title,
  subtitle,
}) => (
  <View>
    <Text
      style={[
        globalStyles.ttHovesDemiBold10,
        globalStyles.letterSpaceOneAndtwoTenth,
        {
          color: colors['lightTheme'].secondaryBlack,
        },
      ]}
    >
      {title}
    </Text>
    <Text
      style={[
        globalStyles.ttHovesRegular12,
        globalStyles.pV12,
        {
          color: colors['lightTheme'].darkGrey,
        },
      ]}
    >
      {subtitle}
    </Text>
  </View>
);
