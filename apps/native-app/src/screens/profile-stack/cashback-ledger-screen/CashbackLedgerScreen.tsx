import { ProfileStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useGetUserCashbackLedgerTransactionsQuery } from '@zonofi/zono-money-store';
import {
  fontConfig,
  GradientText,
  LinearBackgroundWrapper,
  LoadingSpinner,
} from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import { ItemCashbackLedgerTransaction } from '@zonofi/zono-money-profile-stack';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export const CashbackLedgerScreen: React.FC<
  ProfileStackNavProps<'CashbackLedgerScreen'>
> = ({ navigation }) => {
  const { data, isLoading, isSuccess } =
    useGetUserCashbackLedgerTransactionsQuery();
  return (
    <LinearBackgroundWrapper style={styles.container}>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <View>
          <View style={styles.cashback}>
            <Text style={styles.headerText}>
              {Strings.TOTAL_CASHBACK_EARNED}
            </Text>
            <GradientText
              text={isSuccess && data.totalAmount && `₹${data.totalAmount}`}
              textStyle={styles.amount}
            />
          </View>
          {isSuccess && !_.isEmpty(data.items) && (
            <FlatList
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.flatListStyle}
              data={data.items}
              renderItem={({ item }) => {
                return (
                  <ItemCashbackLedgerTransaction
                    date={item.createdDate}
                    amount={item.amount}
                  />
                );
              }}
            />
          )}
        </View>
      )}
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  amount: { fontSize: 30 },
  container: { flex: 1, paddingHorizontal: wp(7), paddingTop: hp(4) },
  cashback: { paddingBottom: hp(5) },
  headerText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: '#A6A4A4',
    fontSize: 13,
  },
  flatListStyle: { paddingBottom: hp(6) },
});
