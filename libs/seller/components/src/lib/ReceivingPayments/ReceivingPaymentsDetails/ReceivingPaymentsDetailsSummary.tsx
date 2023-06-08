import React, { useContext } from 'react';
import { View, Text, Pressable, TouchableOpacity } from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { currencyFormat } from '@zonofi/seller-helpers';
import moment from 'moment-timezone';
import { RecivedPayment } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

const ReceivingPaymentsDetailsSummary = ({
  summaryData,
}: {
  summaryData: RecivedPayment;
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const details = (title, value) => {
    return (
      <View style={styles.detailsView}>
        <Text
          style={[
            styles.titleStyle,
            {
              color: theme.details.subheader,
            },
          ]}
        >
          {title}
        </Text>
        <Text
          style={[
            styles.valueStyle,
            {
              color: theme.text.primary,
            },
          ]}
        >
          {value}
        </Text>
      </View>
    );
  };
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.header.primary,
        },
      ]}
    >
      <View style={styles.leftView}>
        <View style={styles.textView}>
          {details(
            'Receiving Date',
            moment(summaryData?.receivedDate).format('Do MMMM YYYY') ?? '-'
          )}
          {details(
            'RECEIVING AMOUNT',
            currencyFormat.format(summaryData?.totalAmountReceived ?? 0)
          )}
          {details('CASHIER', summaryData?.cashierTeamMemberName ?? '-')}
        </View>
        <View style={styles.textView}>
          {details(
            'RECEIVING BY CASH',
            currencyFormat.format(summaryData?.totalAmountByCash ?? 0)
          )}
          {details(
            'RECEIVING BY CHEQUE',
            currencyFormat.format(summaryData?.totalAmountByCheque ?? 0)
          )}
          {details(
            'RECEIVING BY OTHERS',
            currencyFormat.format(summaryData?.totalAmountByOthers ?? 0)
          )}
        </View>
      </View>
      <View style={styles.rightView}>
        <Text
          style={[
            styles.rightViewTitle,
            {
              color: theme.details.header,
            },
          ]}
        >
          {currencyFormat.format(summaryData?.totalAmountReceived ?? 0)}
        </Text>
        <View style={styles.rightViewValueContainer}>
          <Text style={styles.rightViewValue}>TOTAL RECEIVING AMOUNTS</Text>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 6,
    width: '100%',
    height: '100%',
    minHeight: '100px',
    padding: 20,
  },
  leftView: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
    height: '100%',
  },
  rightView: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '20%',
  },
  detailsView: {
    width: '25%',
  },
  textView: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  titleStyle: {
    fontSize: '12rem',
    lineHeight: '18rem',
    fontFamily: 'Fira Sans',
    textTransform: 'uppercase',
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  valueStyle: {
    fontSize: '14rem',
    lineHeight: '18rem',
    fontFamily: 'Fira Sans',
  },
  rightViewTitle: {
    fontSize: '32rem',
    lineHeight: '38rem',
    fontWeight: 'bold',
    fontFamily: 'Fira Sans',
  },
  rightViewValueContainer: {
    // backgroundColor: '#2D2E38',
    borderRadius: 4,
    marginTop: 4,
    padding: 6,
  },
  rightViewValue: {
    fontSize: '12rem',
    lineHeight: '15rem',
    color: '#9295A5',
    fontWeight: 'bold',
    fontFamily: 'Fira Sans',
    letterSpacing: 1.2,
  },
});

export default ReceivingPaymentsDetailsSummary;
