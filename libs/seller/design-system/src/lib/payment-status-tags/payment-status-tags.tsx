import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import EStyleSheet from 'react-native-extended-stylesheet';
import { PaymentStatusCode } from '@zonofi/seller-rtk-store';

interface PaymentStatusTagsProps {
  paymentStatus: string;
  fontSize?: number;
}

export const PaymentStatusTags: React.FC<PaymentStatusTagsProps> = ({
  paymentStatus,
  fontSize = 12,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getTag = (mainText: string, background: string, color: string) => (
    <View
      style={[
        {
          backgroundColor: background,
          borderColor: 'transparent',
          borderRadius: 5,
          paddingHorizontal: 8,
          paddingVertical: 4,
        },
        styles.tagContainer,
      ]}
    >
      <Text
        style={[
          styles.tagText,
          {
            color: color,
            fontSize,
            ...theme.fontConfig.regular,
            fontWeight: 500,
          },
        ]}
      >
        {mainText}
      </Text>
    </View>
  );

  const getStatusName = (status: string) => {
    switch (status) {
      case PaymentStatusCode.PAID:
        return 'Paid';
      case PaymentStatusCode.Settled:
        return 'Settled';
      case PaymentStatusCode.CONFIRMED:
        return 'Confirmed';
      default:
        return '';
    }
  };

  const getStatus = (status: string) => {
    switch (status) {
      case PaymentStatusCode.CREATED:
        return getTag(
          'Created',
          theme.orderStatusTags.submitted.backgroundColor,
          theme.orderStatusTags.submitted.text
        );
      case PaymentStatusCode.SENT:
        return getTag(
          'Sent',
          theme.orderStatusTags.submitted.backgroundColor,
          theme.orderStatusTags.submitted.text
        );
      case PaymentStatusCode.Cancelled:
        return getTag(
          'Cancelled',
          theme.orderStatusTags.cancelled.backgroundColor,
          theme.orderStatusTags.cancelled.text
        );
      case PaymentStatusCode.Settlment_Initiated:
        return getTag(
          'Settlment Initiated',
          theme.orderStatusTags.waiting.backgroundColor,
          theme.orderStatusTags.waiting.text
        );
      case PaymentStatusCode.PAID:
      case PaymentStatusCode.Settled:
      case PaymentStatusCode.CONFIRMED:
        return getTag(
          getStatusName(status),
          theme.orderStatusTags.submitted.backgroundColor,
          theme.orderStatusTags.submitted.text
        );
      case PaymentStatusCode.FAILED:
        return getTag(
          'Failed',
          theme.orderStatusTags.waiting.backgroundColor,
          theme.orderStatusTags.waiting.text
        );
      default:
        return null;
    }
  };

  return getStatus(paymentStatus);
};

export default PaymentStatusTags;

const styles = EStyleSheet.create({
  tagContainer: {
    borderRadius: 3,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // height: 17,
  },
  tagText: {
    // lineHeight: 25,
  },
}) as {
  tagContainer: any;
  tagText: any;
};
