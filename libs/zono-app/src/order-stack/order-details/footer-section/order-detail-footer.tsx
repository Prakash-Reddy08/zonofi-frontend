import { ComOrderDataLine } from '@zonofi/seller-rtk-store';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_WIDTH } from '../../../constants';
import { useGetIsUserPermitted } from '../../../hooks';
import { colors, globalStyles } from '../../../styles';
import { OrderDiscountLevel } from '../../../types';
import { AcceptOrSubmitButton } from './accept-order-submit-button';
import { CancelOrderButton } from './cancel-order-button';
import { OrderSummarySection } from './order-summary-section';
import { isAndroid } from '@zonofi/common';

interface OrderDetailsFooterProps {
  netOrderValue: string;
  onAcceptOrder: () => void;
  onSubmitOrder: () => void;
  onOpenDiscountModal: (
    line: ComOrderDataLine | undefined,
    discountType: OrderDiscountLevel
  ) => void;
  isSubmitOrder?: boolean;
  isCancelOrder: boolean;
  isAcceptOrder?: boolean;
  onShowOrderSummary: () => void;
  onShowCancelOrder: () => void;
  isSuccessButtonLoading?: boolean;
}

export const OrderDetailsFooter: React.FC<OrderDetailsFooterProps> = ({
  netOrderValue,
  onAcceptOrder,
  onSubmitOrder,
  onOpenDiscountModal,
  isSubmitOrder,
  isAcceptOrder,
  isCancelOrder,
  onShowOrderSummary,
  onShowCancelOrder,
  isSuccessButtonLoading,
}) => {
  const isUserPermittedToEditPrice = useGetIsUserPermitted([
    'sales_order_price_edit',
  ]);

  return (
    <View style={globalStyles.shadowEffect}>
      <LinearGradient
        colors={[colors.lightTheme.white, colors.lightTheme.white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[styles.gradientContainer, isAndroid() && globalStyles.pB14]}
      >
        {/* Order Summary Section */}
        <OrderSummarySection
          onShowOrderSummary={onShowOrderSummary}
          isUserPermittedToEditPrice={
            isUserPermittedToEditPrice && !!(isAcceptOrder || isSubmitOrder)
          }
          onOpenDiscountModal={onOpenDiscountModal}
        />

        {/* Buttons Section */}
        <View style={styles.buttonsContainer}>
          {isCancelOrder && (
            <CancelOrderButton onShowCancelOrder={onShowCancelOrder} />
          )}
          {(isAcceptOrder || isSubmitOrder) && (
            <AcceptOrSubmitButton
              netOrderValue={netOrderValue}
              isSubmitOrder={isSubmitOrder}
              onAcceptOrder={onAcceptOrder}
              onSubmitOrder={onSubmitOrder}
              isShowNetOrderValue={!isSuccessButtonLoading && !isCancelOrder}
              isSuccessButtonLoading={isSuccessButtonLoading}
            />
          )}
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    width: ACTUAL_WIDTH,
    ...globalStyles.alignSelfCenter,
    ...globalStyles.borderRd16,
    backgroundColor: 'transparent',
  },
  buttonsContainer: {
    ...globalStyles.flexRowAlCenterJcSpaceBetn,
    ...globalStyles.gap16,
    ...globalStyles.pH16,
  },
});
