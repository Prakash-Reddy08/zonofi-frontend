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
import { fontConfig } from '@zonofi/design-system';
import {
  FIELD_COLLECTION_ROUTES,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import {
  RecordCheckInButton,
  UnpaidInvoiceCardList,
} from '@zonofi/field-collection-collection-stack';
import { getSelectedCustomerInfo } from '@zonofi/store';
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

  return (
    <GradientView>
      <ScrollView
        contentContainerStyle={styles.scrollViewContainer}
        showsVerticalScrollIndicator={false}
      >
        <InvoiceInfoIconCardGroup />
        {customerInfo?.lastPayment?.paymentDate &&
          customerInfo.lastPayment.amountPaid && (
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
                  .replace(
                    'Z',
                    customerInfo?.dueInvoice?.referenceInvoiceNumber
                  )}
              </Text>
            </View>
          )}
        <Text style={styles.regular16}>{Strings.UNPAID_INVOICES}</Text>
        <UnpaidInvoiceCardList
          customerInfo={customerInfo}
          navigate={navigateToPaymentScreen}
        />
      </ScrollView>
      <View style={styles.buttonGroup}>
          <Button
            text={Strings.COLLECT_PAYMENT}
            variant="gradient"
            onPress={navigateToPaymentInputScreen}
            outerStyle={{ marginVertical: hp(2) }}
          />
          {/* <RecordCheckInButton navigation={navigation} /> */}
        </View>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'column', padding: wp(3) },
  buttonGroup: {
    flexDirection: 'column',
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
    backgroundColor: colors.darkTintedGrey.color,
    paddingBottom: hp(3),
    paddingTop:hp(1),
    paddingHorizontal: wp(5),
    justifyContent: 'space-between',
  },
  bottomSheetContainer: {
    backgroundColor: colors.darkTintedGrey.color,
    flexDirection: 'column',
    flex: 1,
    justifyContent: 'space-evenly',
    paddingHorizontal: wp(3),
  },
  bottomSheetBackground: {
    backgroundColor: colors.darkTintedGrey.color,
    borderRadius: 0,
  },
  infoCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lastPaidInvoice: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    flexShrink: 1,
  },
  viewContainer: {
    backgroundColor: colors.arsenic.color,
    paddingHorizontal: wp(8),
    paddingVertical: hp(1),
    borderRadius: 6,
  },
  view: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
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
  handleIndicator: { backgroundColor: colors.white.color },
  scrollViewContainer: { height: hp(105) },
  regular16: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
    color: colors.white.color,
    marginVertical: hp(2),
  },
});
