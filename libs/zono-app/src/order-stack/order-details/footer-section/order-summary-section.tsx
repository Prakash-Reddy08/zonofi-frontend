import { colors, globalStyles } from '../../../styles';
import { Text } from '../../../common';
import { Strings } from '../../../constants';
import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';
import { ComOrderDataLine } from '@zonofi/seller-rtk-store';
import { OrderDiscountLevel } from '../../../types';

interface OrderSummarySectionProps {
  onShowOrderSummary: () => void;
  isUserPermittedToEditPrice: boolean;
  onOpenDiscountModal: (
    line: ComOrderDataLine | undefined,
    discountType: OrderDiscountLevel
  ) => void;
}

export const OrderSummarySection: React.FC<OrderSummarySectionProps> = ({
  onShowOrderSummary,
  isUserPermittedToEditPrice,
  onOpenDiscountModal,
}) => (
  <View style={styles.container}>
    <TouchableOpacity onPress={onShowOrderSummary}>
      <Text style={styles.summaryText}>{Strings.VIEW_ORDER_SUMMARY}</Text>
    </TouchableOpacity>
    {isUserPermittedToEditPrice && (
      <>
        <Divider style={styles.divider} />
        <TouchableOpacity
          onPress={() =>
            onOpenDiscountModal(undefined, OrderDiscountLevel.ORDER)
          }
        >
          <Text style={styles.discountText}>
            {`+${Strings.ADD_ORDER_LEVEL_DISC}`}
          </Text>
        </TouchableOpacity>
      </>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    ...globalStyles.flexRowAlCenterJcCenter,
    ...globalStyles.gap4,
    ...globalStyles.pV8,
  },
  summaryText: {
    ...globalStyles.ttHovesMedium10,
    color: colors.lightTheme.brandiesBlue,
  },
  divider: {
    ...globalStyles.dividerGray,
    height: 10,
    width: 1,
    backgroundColor: colors.lightTheme.midGrey,
  },
  discountText: {
    ...globalStyles.ttHovesMedium10,
    color: colors.lightTheme.brandiesBlue,
  },
});
