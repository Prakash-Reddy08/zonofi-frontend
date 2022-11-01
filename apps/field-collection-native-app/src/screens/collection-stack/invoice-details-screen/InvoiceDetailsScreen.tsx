import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CollectionStackNavProps } from '../../../navigation';
import {
  colors,
  Button,
  GradientView,
} from '@zonofi/field-collection-design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import { fontConfig } from '@zonofi/zono-money-design-system';
import {
  areNil,
  FIELD_COLLECTION_ROUTES,
  Strings,
  useAppSelector,
} from '@zonofi/zono-money-helpers';
import {
  RecordCheckIn,
  UnpaidInvoiceCardList,
} from '@zonofi/field-collection-collection-stack';
import {
  getSelectedCustomerInfo,
  useGetInvoiceDetailsBySellerMutation,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
import { InvoiceInfoIconCardGroup } from '@zonofi/field-collection-payment-stack';

export const InvoiceDetailsScreen: React.FC<
  CollectionStackNavProps<'InvoiceDetailsScreen'>
> = ({ route, navigation }) => {
  const customerInfo = useAppSelector(getSelectedCustomerInfo);

  const navigateToPaymentScreen = (id: string) => {
    //@ts-ignore
    navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
      screen: FIELD_COLLECTION_ROUTES.QR_PAYMENT_SCREEN,
      params: { paymentRequestId: id },
    });
  };

  const navigateToPaymentInputScreen = () => {
    //@ts-ignore
    navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
      screen: FIELD_COLLECTION_ROUTES.PAYMENT_INPUT_SCREEN,
    });
  };

  const [fetch, response] = useGetInvoiceDetailsBySellerMutation();

  React.useEffect(() => {
    if (
      !areNil([
        customerInfo,
        customerInfo.sellerWorkspaceId,
        customerInfo.inviteId,
      ])
    ) {
      fetch({
        inviteId: customerInfo?.inviteId,
        sellerWorkspaceId: customerInfo?.sellerWorkspaceId,
        invoiceStatus: 'UD',
      });
    }
  }, [customerInfo]);

  return (
    <GradientView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContainer}
        showsVerticalScrollIndicator={false}
      >
        <InvoiceInfoIconCardGroup />
        {customerInfo?.lastPayment?.paymentDate &&
          customerInfo.lastPayment.amountPaid &&
          customerInfo?.lastPaidInvoice && (
            <View style={styles.pastInvoiceContainer}>
              <Text style={styles.lastPaidInvoice}>
                {Strings.LAST_PAID_INVOICE.replace(
                  'X',
                  moment(customerInfo?.lastPayment?.paymentDate).format(
                    'Do MMM'
                  )
                )
                  .replace(
                    'Y',
                    customerInfo?.lastPayment?.amountPaid.toLocaleString()
                  )
                  .replace('Z', customerInfo?.lastPaidInvoice?.docNumber)}
              </Text>
            </View>
          )}
        <Text style={styles.regular16}>{Strings.UNPAID_INVOICES}</Text>
        <UnpaidInvoiceCardList
          customerInfo={customerInfo}
          navigate={navigateToPaymentScreen}
          invoices={response?.data?.invoices}
          isLoading={response?.isLoading}
        />
      </ScrollView>
      <View style={styles.buttonGroup}>
        <RecordCheckIn navigation={navigation} />
        <Button
          text={Strings.COLLECT_PAYMENT}
          variant={_.isEmpty(response?.data?.invoices) ? 'plain' : 'gradient'}
          onPress={navigateToPaymentInputScreen}
          outerStyle={styles.outerStyle}
          disabled={_.isEmpty(response?.data?.invoices)}
        />
      </View>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
    paddingVertical: 0,
    justifyContent: 'space-between',
  },
  buttonGroup: {
    backgroundColor: colors.darkTintedGrey.color,
    paddingVertical: hp(1),
    flexDirection: 'row',
  },
  lastPaidInvoice: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    flexShrink: 1,
  },
  pastInvoiceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.charlestonGrey.color,
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
    borderRadius: 10,
    marginTop: hp(1.5),
  },
  scrollViewContainer: {
    marginHorizontal: wp(3),
  },
  regular16: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
    color: colors.white.color,
    marginVertical: hp(2),
  },
  outerStyle: { marginVertical: hp(2), width: wp(62) },
});
