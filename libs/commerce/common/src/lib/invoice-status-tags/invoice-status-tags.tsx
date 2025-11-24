import React, { useContext } from 'react';
import { PaymentCodes } from '@zonofi/seller-rtk-store';
import { View, Text } from 'react-native';
import { ThemeContext, fontConfig } from '@zonofi/shared';
import EStyleSheet from 'react-native-extended-stylesheet';

interface InvoiceStatusTagsProps {
  invoiceStatus: string;
  fontSize?: number;
}

export const InvoiceStatusTags: React.FC<InvoiceStatusTagsProps> = ({
  invoiceStatus,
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
          borderRadius: 4,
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

  const getStatus = (status: string) => {
    switch (status) {
      case PaymentCodes.All_Payments:
        return getTag(
          'All Payments',
          theme.orderStatusTags.submitted.backgroundColor,
          theme.orderStatusTags.submitted.text
        );
      case PaymentCodes.Cancelled:
        return getTag(
          'Cancelled',
          theme.orderStatusTags.cancelled.backgroundColor,
          theme.orderStatusTags.cancelled.text
        );
      case PaymentCodes.PartiallyPaid:
        return getTag(
          'Partially Paid',
          theme.orderStatusTags.waiting.backgroundColor,
          // theme.orderStatusTags.waiting.text
          '#734D00'
        );
      case PaymentCodes.OverDue:
        return getTag(
          'Over Due',
          theme.orderStatusTags.cancelled.backgroundColor,
          theme.orderStatusTags.cancelled.text
        );
      case PaymentCodes.Paid:
        return getTag(
          'Paid',
          theme.orderStatusTags.submitted.backgroundColor,
          theme.orderStatusTags.submitted.text
        );
      case PaymentCodes.Pending:
        return getTag(
          'Pending',
          // theme.orderStatusTags.waiting.backgroundColor,
          '#FCEBE7',
          // theme.orderStatusTags.waiting.text
          '#631805'
        );
      case PaymentCodes.UnPaid:
        return getTag(
          'Un Paid',
          theme.orderStatusTags.waiting.backgroundColor,
          theme.orderStatusTags.waiting.text
        );
      default:
        return null;
    }
  };

  return getStatus(invoiceStatus);
};

export default InvoiceStatusTags;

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
});
