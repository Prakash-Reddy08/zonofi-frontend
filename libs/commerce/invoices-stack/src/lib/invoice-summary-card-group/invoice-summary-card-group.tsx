import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import { ThemeContext, TogglePopUp } from '@zonofi/shared';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';

export enum InvoicePaymentSummaryStatus {
  All_Payments = 'Total',
  OverDue = 'Over due',
  UnPaid = 'Unpaid',
  Paid = 'Paid',
  PartiallyPaid = 'Partially Paid',
  Default = '-',
  Pending = 'Pending',
  Cancelled = 'Cancelled',
}

export interface InvoiceSummaryCard {
  id: InvoicePaymentSummaryStatus;
  amount: string;
}

interface InvoiceSummaryCardGroupProps {
  summaryData: InvoiceSummaryCard[];
}

export const InvoiceSummaryCardGroup: React.FC<
  InvoiceSummaryCardGroupProps
> = ({ summaryData }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getPaymentSummaryCardType = (type: InvoicePaymentSummaryStatus) => {
    switch (type) {
      case InvoicePaymentSummaryStatus.All_Payments:
        return {
          text: InvoicePaymentSummaryStatus.All_Payments,
          color: theme.status.default,
        };
      case InvoicePaymentSummaryStatus.OverDue:
        return {
          text: InvoicePaymentSummaryStatus.OverDue,
          color: theme.status.danger,
        };
      case InvoicePaymentSummaryStatus.Paid:
        return {
          text: InvoicePaymentSummaryStatus.Paid,
          color: theme.status.success,
        };
      case InvoicePaymentSummaryStatus.UnPaid:
        return {
          text: InvoicePaymentSummaryStatus.UnPaid,
          color: theme.status.neutral,
        };
      default:
        return { text: '', color: '' };
    }
  };

  const renderSummaryCard = (
    summaryType: InvoicePaymentSummaryStatus,
    amount: string
  ) => (
    <View
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        minWidth: 190,
        minHeight: 80,
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 6,
        paddingLeft: 15,
      }}
    >
      <Text
        style={{
          color: theme.text.primary,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
        nativeID="summary-card-header-text"
      >
        {getPaymentSummaryCardType(summaryType).text}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text
          style={{
            color: getPaymentSummaryCardType(summaryType).color,
            fontFamily: theme.fontConfig.bold.fontFamily,
            marginRight: 0,
          }}
          nativeID="summary-card-value-text"
        >
          {getCalculatedAmount(amount, true)}
        </Text>
        <TogglePopUp
          heading={getPaymentSummaryCardType(summaryType).text}
          value={getFormattedAmount(Number(amount), true)}
        />
      </View>
    </View>
  );

  return (
    <View
      style={{
        flexDirection: 'row',
        borderRadius: 10,
      }}
    >
      {summaryData.map((value) => {
        return (
          <View
            key={(Math.random() * 100).toString()}
            style={{ marginLeft: 10 }}
          >
            {renderSummaryCard(value.id, value.amount)}
          </View>
        );
      })}
    </View>
  );
};

export default InvoiceSummaryCardGroup;
