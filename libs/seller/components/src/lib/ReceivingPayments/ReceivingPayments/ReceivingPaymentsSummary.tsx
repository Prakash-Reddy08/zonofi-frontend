import React from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { currencyFormat } from '@zonofi/seller-helpers';

interface ReceivingPaymentsSummaryProps {
  summaryData: any;
}

const ReceivingPaymentsSummary: React.FC<ReceivingPaymentsSummaryProps> = ({
  summaryData,
}) => {
  const SummaryCard = (label, value, isAmount = true) => {
    return (
      <View style={styles.summaryCardView}>
        <Text style={styles.labelStyles}>{label}</Text>
        <Text style={styles.amountStyles}>
          {isAmount ? currencyFormat.format(value) : value}
        </Text>
      </View>
    );
  };
  return (
    <View style={styles.summarView}>
      {SummaryCard(
        'Total Amount Received',
        summaryData?.totalAmountReceived ?? 0
      )}
      <View style={styles.summaryCardLine} />
      {SummaryCard(
        'Total No Of Payments',
        summaryData?.totalNoOfPayments ?? 0,
        false
      )}
      <View style={styles.summaryCardLine} />
      {SummaryCard(
        'Amount Received By Cash',
        summaryData?.totalAmountByCash ?? 0
      )}
      <View style={styles.summaryCardLine} />
      {SummaryCard(
        'Amount Received By Cheque',
        summaryData?.totalAmountByCheque ?? 0
      )}
      <View style={styles.summaryCardLine} />
      {SummaryCard(
        'Amount Received By Others',
        summaryData?.totalAmountByOthers ?? 0
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  summarView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: Colors.zonoPrimaryDark,
    borderRadius: 6,
    width: '84%',
  },
  summaryCardLine: {
    height: 30,
    width: 2,
    backgroundColor: Colors.zonoDarkGrey,
  },
  summaryCardView: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  labelStyles: {
    color: Colors.zonoDarkGrey,
    fontFamily: 'Fira Sans',
    fontSize: 12,
  },
  amountStyles: {
    color: Colors.zonoWhite,
    fontFamily: 'Fira Sans',
    fontSize: 20,
  },
});
export default ReceivingPaymentsSummary;
