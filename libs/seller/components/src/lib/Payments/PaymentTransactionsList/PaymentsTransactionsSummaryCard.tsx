import React from 'react';
import { StyleProp, Text, TextStyle, View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { PaymentSyles } from '../style';

interface PaymentsTransactionsSummaryCardProps {
  amountTextStyle: StyleProp<TextStyle>;
  amount: string;
  label: string;
}

const PaymentsTransactionsSummaryCard: React.FC<
  PaymentsTransactionsSummaryCardProps
> = ({ amount, amountTextStyle, label }) => {
  return (
    <View style={styles.summaryCardView}>
      <Text style={[PaymentSyles.FiraSansDarkGrey12]}>{label}</Text>
      <Text style={amountTextStyle}>{amount}</Text>
    </View>
  );
};

const styles = EStyleSheet.create({
  summaryCardView: { flexDirection: 'column', alignItems: 'center' },
});

export default PaymentsTransactionsSummaryCard;
