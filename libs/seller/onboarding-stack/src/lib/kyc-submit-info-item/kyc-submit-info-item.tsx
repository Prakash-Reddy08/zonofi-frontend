import { fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface KycSubmitInfoItemProps {
  variant: 'submitted' | 'success' | 'failed';
  heading: string;
  value: string;
}

export const KycSubmitInfoItem: React.FC<KycSubmitInfoItemProps> = ({
  value,
  variant,
  heading,
}) => {
  const getIndicator = () => {
    switch (variant) {
      case 'submitted':
        return <Z_SVGS.InProgress />;
      case 'failed':
        return <Z_SVGS.Failed />;
      case 'success':
        return <Z_SVGS.Success />;
      default:
        return <Z_SVGS.InProgress />;
    }
  };

  return (
    <View style={styles.row}>
      {getIndicator()}
      <Text style={styles.regularText}>{`${heading}: ${value}`}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  regularText: {
    ...fontConfig.default.condensedSemiBold,
    fontSize: 14,
    color: colors.white.color,
  },
  row: { flexDirection: 'row' },
});

export default KycSubmitInfoItem;
