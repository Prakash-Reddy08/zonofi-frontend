import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { TransactionDetailsCard } from '@zonofi/field-collection-payment-stack';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { currencyFormat, Strings } from '@zonofi/helpers';
import {
  Button,
  colors,
  GradientView,
} from '@zonofi/field-collection-design-system';
import { fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import moment from 'moment';
import { getUnpaidInvoiceItemArray, store } from '@zonofi/store';
import _ from 'lodash';
import { RecordCheckInButton } from '@zonofi/field-collection-collection-stack';

export const PaymentSuccessScreen: React.FC<
  PaymentStackNavProps<'PaymentSuccessScreen'>
> = ({ route, navigation }) => {
  const MOCK_DATE_TIME = '2022-06-08T04:55:01.000Z';
  const id = route.params.paymentID;
  const clearedInvoices = getUnpaidInvoiceItemArray(store.getState());
  const totalAmount = !_.isEmpty(clearedInvoices)
    ? clearedInvoices.map((val) => val.invoiceAmount).reduce((p, c) => p + c)
    : 0;

  return (
    <GradientView style={styles.container}>
      <ScrollView>
        <View style={styles.center}>
          <SvgAsset
            SVGComponent={SVGS.CircularTick}
            style={{ marginLeft: -8 }}
            height={90}
            width={100}
          />
          <Text style={styles.boldText}>
            {currencyFormat.format(totalAmount)}
          </Text>
          <Text style={styles.lightText}>
            {`${moment(MOCK_DATE_TIME).format('MMMM DD, YYYY')} at ${moment(
              MOCK_DATE_TIME
            ).format('hh:mm a')}`}
          </Text>
        </View>
        <TransactionDetailsCard paymentRequestId={id} />
        <View style={styles.buttonContainer}>
          <Button
            disabled= {true}
            text={Strings.COLLECT_PAYMENT}
            onPress={() => {}}
            variant={'gradient'}
          />
          <View style={styles.H1} />
          <RecordCheckInButton navigation={navigation} />
        </View>
      </ScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  boldText: {
    ...fontConfig.default.circularStdBold,
    fontSize: 42,
    color: colors.white.color,
  },
  lightText: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 14,
    color: colors.white.color,
  },
  center: {
    alignItems: 'center',
  },
  buttonContainer: {
    backgroundColor: colors.darkTintedGrey.color,
    paddingVertical: hp(1),
    paddingHorizontal: wp(5),
    justifyContent: 'space-between',
  },
  buttonStyle: {
    marginVertical: hp(1),
    paddingVertical: hp(2),
    borderRadius: 10,
  },
  H1: { height: hp(1) },
});
