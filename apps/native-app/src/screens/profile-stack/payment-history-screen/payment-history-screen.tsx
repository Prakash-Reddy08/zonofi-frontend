import { ProfileStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import {
  getCustomerInvite,
  store,
  useGetPaymentHistoryQuery,
  useGetUserCashbackLedgerTransactionsQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import {
  colors,
  fontConfig,
  LinearBackgroundWrapper,
  LoadingSpinner,
} from '@zonofi/design-system';
import { formatDate, formatDateTime, Strings } from '@zonofi/helpers';
import _ from 'lodash';
import { PaymentHistory } from '@zonofi/profile-stack';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export const PaymentHistoryScreen: React.FC<
  ProfileStackNavProps<'PaymentHistoryScreen'>
> = ({ navigation }) => {
  const custInviteData = getCustomerInvite(store.getState());
  const [getWorkSpaceData, workSpaceDetails] =
  useLazyGetWorkSpaceDetailsByIdQuery();
  const { data, isLoading, isSuccess } = useGetPaymentHistoryQuery(
    custInviteData.seller.workspaceId
    );
  const getStatus = (status: string) => {
    if (status === 'P') {
      return Strings.SUCCESSFUL;
    }
    return Strings.FAILED;
  };

  return (
    <LinearBackgroundWrapper style={styles.container}>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <View>
          <View style={styles.cashback}>
            <Text style={styles.headerText}>{Strings.PAYMENT_HISTORY}</Text>
          </View>
          {isSuccess && !_.isEmpty(data.payments) && (
            <FlatList
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.flatListStyle}
              data={data.payments}
              renderItem={({ item }) => {
                return (
                  <PaymentHistory
                    distributor={item.customerName}
                    date={formatDateTime(item.paymentDate)}
                    paymentStatus={getStatus(item.status)}
                    amount={item.amountPaid}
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
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 20,
  },
  flatListStyle:{ paddingBottom: hp(6) }
});
