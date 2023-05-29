import React, { useContext } from 'react';
import { View } from 'react-native';
import PaymentSummaryCard from './PaymentsTransactionsSummaryCard';
import { STRINGS } from '../strings';
import { PaymentSyles } from '../style';
import { Colors } from '../colors';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { ThemeContext } from '@zonofi/shared';

interface PaymentsSummaryProps {
  successPayment: number;
  pendingPayment: number;
  failurePayment: number;
}

const PaymentsTransactionsSummary: React.FC<PaymentsSummaryProps> = ({
  successPayment,
  pendingPayment,
  failurePayment,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={[
        styles.summarView,
        {
          backgroundColor: theme.linearGradient.primary,
        },
      ]}
    >
      <PaymentSummaryCard
        amountTextStyle={[
          PaymentSyles.FiraSansSuccessGreen20,
          styles.marginTopThree,
        ]}
        label={STRINGS.Total_Successfull_Payment}
        amount={successPayment}
      />
      <View style={styles.summaryCardView} />
      <PaymentSummaryCard
        amountTextStyle={[
          PaymentSyles.FiraSansFailRed20,
          styles.marginTopThree,
        ]}
        label={STRINGS.Total_Pending_Payment}
        amount={pendingPayment}
      />
      <View style={styles.summaryCardView} />
      <PaymentSummaryCard
        amountTextStyle={[
          PaymentSyles.FiraSansFailRed20,
          styles.marginTopThree,
        ]}
        label={STRINGS.Total_Failed_Payment}
        amount={failurePayment}
      />
    </View>
  );
};

const styles = EStyleSheet.create({
  summarView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    borderRadius: 6,
    width: '82%',
  },
  marginTopThree: { marginTop: 3 },
  summaryCardView: {
    height: 30,
    width: 2,
    backgroundColor: Colors.zonoDarkGrey,
  },
});
export default PaymentsTransactionsSummary;
