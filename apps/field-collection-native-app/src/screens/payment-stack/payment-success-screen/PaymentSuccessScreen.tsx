import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  ButtonStack,
  TransactionDetailsCard,
} from '@zonofi/field-collection-payment-stack';
import {
  currencyFormat,
  FIELD_COLLECTION_ROUTES,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import { fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import moment from 'moment';
import {
  getSelectedCustomerInfo,
  getTeamMember,
  getUnpaidInvoiceItemArray,
  store,
  useRecordVisitMutation,
} from '@zonofi/store';
import _ from 'lodash';

export const PaymentSuccessScreen: React.FC<
  PaymentStackNavProps<'PaymentSuccessScreen'>
> = ({ route, navigation }) => {
  const MOCK_AMOUNT = 5000;
  const MOCK_DATE_TIME = '2022-06-08T04:55:01.000Z';
  const id = route.params.paymentID;

  const clearedInvoices = getUnpaidInvoiceItemArray(store.getState());
  const [post, response] = useRecordVisitMutation();
  const teamMember = useAppSelector(getTeamMember);
  const customer = useAppSelector(getSelectedCustomerInfo);

  const recordCheckIn = () => {
    if (teamMember && customer) {
      post({
        userId: teamMember?.teamInviteId,
        customerId: customer?.inviteId,
        lat: '29.32',
        lng: '30.32',
        visitedDateTime: moment().format('YYYY-MM-DD HH:mm:ss'),
      });
    }
  };
  React.useEffect(() => {
    if (response?.isSuccess) {
      navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
        screen: FIELD_COLLECTION_ROUTES.CHECKIN_SUCCESS_SCREEN,
      });
    }
  }, [response]);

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
        <ButtonStack
          primaryText={Strings.COLLECT_PAYMENT}
          onPressPrimary={() => {}}
          secondaryText={Strings.RECORD_CHECKIN}
          onPressSecondary={recordCheckIn}
        />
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
});
