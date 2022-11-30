import { fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import { colors, KYCStepStatus } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface KycSubmitInfoItemProps {
  variant: KYCStepStatus | string;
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
      case KYCStepStatus.PENDING:
        return <Z_SVGS.InProgress />;
      case KYCStepStatus.REJECTED:
        return <Z_SVGS.Failed />;
      case KYCStepStatus.APPROVED:
        return <Z_SVGS.Success />;
      default:
        return <Z_SVGS.InProgress />;
    }
  };

  return (
    <View style={styles.row}>
      <Text style={styles.regularText}>
        {getIndicator()}
        {` ${heading}: ${value}`}
      </Text>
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
