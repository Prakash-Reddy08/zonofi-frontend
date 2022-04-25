import { ProfileStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useGetUserCashbackLedgerTransactionsQuery } from '@zonofi/store';
import {
  colors,
  fontConfig,
  LinearBackgroundWrapper,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import _ from 'lodash';
import { ItemPaymentHistory } from '@zonofi/profile-stack';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export const PaymentHistoryScreen: React.FC<
  ProfileStackNavProps<'CashbackLedgerScreen'>
> = ({ navigation }) => {
  const data = [
    {
      distributor: 'Maxima Electricals',
      date: '12.04.22',
      time: '05:31 AM',
      amount: -200,
      paymentStatus: 'Successful',
    },
    {
      distributor: 'Pruthvi Raj V',
      date: '14.03.22, ',
      time: '05:31 AM',
      amount: -200,
      paymentStatus: 'Successful',
    },
    {
      distributor: 'Santhosh Traders',
      date: '08.02.22',
      time: '05:31 AM',
      amount: -10000.50,
      paymentStatus: 'Successful',
    },
    {
      distributor: 'Amaresh Interiors',
      date: '28.10.22',
      time: '05:31 AM',
      amount: - 800.50,
      paymentStatus: 'Failed',
    },
  ];
  return (
    <LinearBackgroundWrapper style={styles.container}>
      <View>
        <View style={styles.cashback}>
          <Text style={styles.headerText}>{Strings.PAYMENT_HISTORY}</Text>
        </View>
        <FlatList
          data={data.items}
          renderItem={({ item }) => {
            return (
              <ItemPaymentHistory
                distributor={item.distributor}
                date={item.date}
                time={item.time}
                amount={item.amount}
                paymentStatus={item.paymentStatus}
              />
            );
          }}
        />
      </View>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  amount: { fontSize: 30 },
  container: { flex: 1, paddingHorizontal: wp(7), paddingTop: hp(4) },
  cashback: { paddingBottom: hp(5) },
  headerText: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 20,
  },
});
