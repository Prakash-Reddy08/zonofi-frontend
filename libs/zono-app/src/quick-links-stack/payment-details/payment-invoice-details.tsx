import { Invoice } from '@zonofi/seller-rtk-store';
import React from 'react';
import { View } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { InvoiceInfoCard } from '../invoice-card-view/invoice-info-card';
import { Strings } from '../../locales';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface PaymentInvoiceDetailsProps {
  isLoading: boolean;
  invoiceDetails: Invoice[];
}

export const PaymentInvoiceDetails: React.FC<PaymentInvoiceDetailsProps> = ({
  isLoading,
  invoiceDetails = [],
}) => {
  return (
    <View style={[globalStyles.mB24]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.SELECTED_INVOICES}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.mT4,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {Strings.LINK_PAYMENT_TO_INVOICES}
      </Text>

      <View style={[globalStyles.mT12]}>
        {isLoading
          ? Array(2)
              .fill(0)
              .map((_, index) => (
                <ShimmerView
                  height={ACTUAL_HEIGHT * 0.2}
                  width={ACTUAL_WIDTH * 0.92}
                  visible={false}
                  shimmerStyle={[globalStyles.borderRd6, globalStyles.mB12]}
                />
              ))
          : invoiceDetails?.map((item, index) => (
              <InvoiceInfoCard
                key={`${item?.id}-${index}`}
                item={item}
                onPaymentInvoicePress={() => {}}
              />
            ))}
      </View>
    </View>
  );
};
