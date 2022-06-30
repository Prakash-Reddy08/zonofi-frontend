import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, View, StyleSheet, Image } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { SVGS, colors, fontConfig } from '@zonofi/design-system';
import {
  ButtonStack,
  ClearedInvoicesCard,
} from '@zonofi/field-collection-payment-stack';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';
import { GradientView } from '@zonofi/field-collection-design-system';

export const QRPaymentScreen: React.FC<
  PaymentStackNavProps<'QRPaymentScreen'>
> = ({ route, navigation }) => {

  const navigateToManualPaymenyScreen = () => {
    navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
      screen: FIELD_COLLECTION_ROUTES.MANUAL_PAYMENT_SCREEN,
    });
  };
  const svgList = [
    SVGS.GooglePay,
    SVGS.PhonePeLogo,
    SVGS.PaytmLogo,
    SVGS.BhimUpi,
  ];
  return (
    <GradientView style={styles.container}>
      <ClearedInvoicesCard />
      <View style={styles.center}>
        <SVGS.QRCode height={hp(25)} width={wp(50)} />
        {/* <Image
        source={{
          uri: '',
          width: wp(50),
          height: hp(30),
        }}
        style={styles.image}
        resizeMode={'contain'}
      /> */}
        <Text style={styles.scanQR}>{Strings.SCAN_QR_HURRY}</Text>
        <View style={styles.svgs}>
          {svgList.map((SVG) => (
            <View style={styles.svgContainer}>
              <SVG height={35} width={35} />
            </View>
          ))}
        </View>
      </View>
      <ButtonStack
        primaryText={Strings.COMPLETED}
        onPressPrimary={() => {}}
        secondaryText={Strings.COLLECT_CASH_CHEQUE}
        onPressSecondary={navigateToManualPaymenyScreen}
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  scanQR: {
    color: colors.zonoWhite.color,
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: wp(5),
    paddingTop: hp(2),
  },
  svgs: {
    flexDirection: 'row',
    marginVertical: hp(3),
    alignSelf: 'center',
  },
  svgContainer: { paddingHorizontal: wp(5) },
  container: {
    justifyContent: 'space-between',
  },
  image: { marginVertical: -hp(12) },
  center: { alignItems: 'center' },
});
