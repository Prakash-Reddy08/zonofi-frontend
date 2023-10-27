import React, { useContext } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { ThemeContext, TogglePopUp, getCalculatedAmount, getFormattedAmount } from '@zonofi/shared';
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

export interface InvoiceSummaryCardType {
  summaryCard: InvoiceSummaryCard[];
}

interface InvoiceSummaryCardGroupProps {
  SummaryCards: InvoiceSummaryCardType;
  LoadingStatus: { loading: boolean; error: string };
}

export const InvoiceSummaryCardGroup: React.FC<
  InvoiceSummaryCardGroupProps
> = ({ SummaryCards, LoadingStatus }) => {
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
        alignItems: 'flex-start',
        justifyContent: 'center',
        minWidth: 190,
        height: 80,
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 6,
        paddingLeft: 15,
        paddingVertical: 15,
      }}
    >
      <Text
        style={{
          color: theme.text.primary,
          fontFamily: 'Fira Sans',
        }}
        nativeID="summary-card-header-text"
      >
        {getPaymentSummaryCardType(summaryType).text}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text
          style={{
            color: getPaymentSummaryCardType(summaryType).color,
            fontFamily: 'Fira Sans',
            paddingTop: 3,
            fontWeight: 'bold',
            marginRight: 4,
          }}
          nativeID="summary-card-value-text"
        >
          {getCalculatedAmount(amount)}
        </Text>
        <TogglePopUp
          heading={getPaymentSummaryCardType(summaryType).text}
          value={getFormattedAmount(Number(amount))}
        />
      </View>
    </View>
  );

  const getSummaryCards = (
    SummaryCards: InvoiceSummaryCardType,
    Loading: { loading: boolean; error: string }
  ) => {
    if (Loading.loading) {
      return (
        <ActivityIndicator
          color={'#9295A5'}
          size={'large'}
          style={{
            height: 80,
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 550,
          }}
        />
      );
    } else {
      if (Loading.error) {
        return (
          <Text style={{ color: theme.text.primary }}>{Loading.error}</Text>
        );
      } else {
        if (SummaryCards) {
          return SummaryCards.summaryCard.map((value) => {
            return (
              <View
                key={(Math.random() * 100).toString()}
                style={{ marginLeft: 8 }}
              >
                {renderSummaryCard(value.id, value.amount)}
              </View>
            );
          });
        }
      }
    }
    return null;
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        borderRadius: 10,
      }}
    >
      {getSummaryCards(SummaryCards, LoadingStatus)}
    </View>
  );
};

export default InvoiceSummaryCardGroup;
