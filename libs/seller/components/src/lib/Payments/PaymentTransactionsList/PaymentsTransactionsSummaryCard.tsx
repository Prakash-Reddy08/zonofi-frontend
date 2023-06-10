import { currencyFormat } from '@zonofi/seller-helpers';
import React, { useContext } from 'react';
import { StyleProp, Text, TextStyle, View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { PaymentSyles } from '../style';
import { Theme, ThemeContext } from '@zonofi/shared';
import { DashboardColors } from '../../Dashboard/colors';

interface PaymentsTransactionsSummaryCardProps {
  amountTextStyle: StyleProp<TextStyle>;
  amount: number;
  label: string;
}

const PaymentsTransactionsSummaryCard: React.FC<
  PaymentsTransactionsSummaryCardProps
> = ({ amount, amountTextStyle, label }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        height: '5rem',
        minHeight: '3.5rem',
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 6,
        paddingLeft: 15,
        paddingVertical: 15,
        marginRight: 10,
        width: '15.78vw',
      }}
    >
      <Text style={[PaymentSyles(theme).FiraSansWhite12]}>{label}</Text>
      <Text style={amountTextStyle}>{currencyFormat.format(amount)}</Text>
    </View>
  );
};

export default PaymentsTransactionsSummaryCard;
