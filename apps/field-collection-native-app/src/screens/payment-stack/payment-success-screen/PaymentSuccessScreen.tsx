import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { TransactionDetailsCard } from '@zonofi/field-collection-payment-stack';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  currencyFormat,
  FIELD_COLLECTION_ROUTES,
  Strings,
} from '@zonofi/zono-money-helpers';
import {
  Button,
  colors,
  GradientView,
} from '@zonofi/field-collection-design-system';
import { fontConfig, SvgAsset, SVGS } from '@zonofi/zono-money-design-system';
import {
  getAmountPaid,
  getPaymentRequestId,
  useAppSelector,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
import { RecordCheckInButton } from '@zonofi/field-collection-collection-stack';

export const PaymentSuccessScreen: React.FC<
  PaymentStackNavProps<'PaymentSuccessScreen'>
> = ({ route, navigation }) => {
  const totalAmount = useAppSelector(getAmountPaid);
  const paymentId = useAppSelector(getPaymentRequestId);
  return (
    <GradientView
      style={[styles.container, { paddingHorizontal: 0, paddingVertical: 0 }]}
    >
      <ScrollView contentContainerStyle={styles.marginW3}>
        <View style={styles.center}>
          <SvgAsset
            SVGComponent={SVGS.CircularTick}
            style={{ marginLeft: -8 }}
            height={150}
            width={180}
          />
          <Text style={styles.boldText}>
            {currencyFormat.format(totalAmount)}
          </Text>
        </View>
        <TransactionDetailsCard paymentRequestId={paymentId} />
      </ScrollView>
      <View style={styles.buttonContainer}>
        <Button
          text={Strings.GO_TO_HOME}
          onPress={() => {
            navigation.navigate(
              FIELD_COLLECTION_ROUTES.BOTTOM_NAVIGATION_STACK,
              {
                screen: FIELD_COLLECTION_ROUTES.HOME_SCREEN,
              }
            );
          }}
          variant={'gradient'}
        />
        <View style={styles.H1} />
        <RecordCheckInButton navigation={navigation} />
      </View>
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
  marginW3: {
    margin: wp(3),
  },
});
