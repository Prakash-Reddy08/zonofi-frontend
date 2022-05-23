import {
  ProfileStackNavProps,
} from '../../../navigation/stack-param-list';
import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  useGetUserCoinsTransactionsQuery,
} from '@zonofi/store';
import {
  fontConfig,
  GradientText,
  LinearBackgroundWrapper,
  LoadingSpinner,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import _ from 'lodash';
import { ItemZcoinTransactionsLedger } from '@zonofi/profile-stack';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export const ZCoinLedgerScreen: React.FC<
  ProfileStackNavProps<'ZCoinLedgerScreen'>
> = ({ navigation }) => {
  const { data, isLoading, isSuccess } =
    useGetUserCoinsTransactionsQuery();

  return (
    <LinearBackgroundWrapper style={styles.container}>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <View>
          <View style={styles.zcoins}>
            <Text style={styles.headerText}>{Strings.ZCOIN_BALANCE}</Text>
            {isSuccess && data.totalAmount && (
              <GradientText
                text={`₹${data.totalAmount}`}
                textStyle={styles.amount}
              />
            )}
          </View>
          {isSuccess && !_.isEmpty(data.items) && (
            <FlatList
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.flatListStyle}
              data={data.items}
              renderItem={({ item }) => {
                return (
                  <ItemZcoinTransactionsLedger
                    actionType={item.action}
                    amount={item.amount}
                    date={item.createdDate}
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
  zcoins: { paddingBottom: hp(5) },
  headerText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: '#A6A4A4',
    fontSize: 13,
  },
  flatListStyle:{ paddingBottom: hp(6) }
});
