import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import { ThemeContext, TogglePopUp } from '@zonofi/shared';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';

export enum PaymentPaymentSummaryStatus {
  Total_Succesfull_Payments = 'Total Succesfull Payments',
  Total_Pending_Payments = 'Total Pending Payments',
  Total_Failed_Payment = 'Total Failed Payments',
}

export interface PaymentSummaryCard {
  id: PaymentPaymentSummaryStatus;
  amount: string;
}

interface PaymentSummaryCardGroupProps {
  summaryData: PaymentSummaryCard[];
}

export const PaymentSummaryCardGroup: React.FC<
  PaymentSummaryCardGroupProps
> = ({ summaryData }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getPaymentSummaryCardType = (type: PaymentPaymentSummaryStatus) => {
    switch (type) {
      case PaymentPaymentSummaryStatus.Total_Succesfull_Payments:
        return {
          text: PaymentPaymentSummaryStatus.Total_Succesfull_Payments,
          // color: theme.status.success,
          color: '#2ABB7F',
        };
      case PaymentPaymentSummaryStatus.Total_Failed_Payment:
        return {
          text: PaymentPaymentSummaryStatus.Total_Failed_Payment,
          // color: theme.status.danger,
          color: '#DD360C',
        };
      case PaymentPaymentSummaryStatus.Total_Pending_Payments:
        return {
          text: PaymentPaymentSummaryStatus.Total_Pending_Payments,
          // color: theme.status.danger,
          color: '#FFAB00',
        };
      default:
        return { text: '', color: '' };
    }
  };

  const renderSummaryCard = (
    summaryType: PaymentPaymentSummaryStatus,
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

export default PaymentSummaryCardGroup;
