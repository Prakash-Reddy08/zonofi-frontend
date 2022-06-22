import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, View, StyleSheet, Image } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  SVGS,
  LinearBackgroundWrapper,
  colors,
  fontConfig,
  Button,
  ButtonVariants,
} from '@zonofi/design-system';
import { getQRCodeBase64, store } from '@zonofi/store';
import {
  BottomButtonsCard,
  ClearedInvoicesCard,
} from '@zonofi/field-collection-payment-stack';
import { Strings } from '@zonofi/helpers';

export const QRPaymentScreen: React.FC<
  PaymentStackNavProps<'QRPaymentScreen'>
> = ({ route, navigation }) => {
  // const qrImage = getQRCodeBase64(store.getState());

  const svgList = [
    SVGS.GooglePay,
    SVGS.PhonePeLogo,
    SVGS.PaytmLogo,
    SVGS.BhimUpi,
  ];
  return (
    <LinearBackgroundWrapper style={styles.container}>
      <ClearedInvoicesCard />
      <SVGS.QRCode height={hp(25)} width={wp(50)} />
      {/* <Image
            source={{
              uri: qrImage,
              width: wp(50),
              height: hp(30),
            }}
            style={styles.image}
            resizeMode={'contain'}
          /> */}
      <Text style={styles.scanQR}>{Strings.SCAN_QR_HURRY.slice(0, 69)}</Text>
      <View style={styles.svgs}>
        {svgList.map((SVG) => (
          <View style={styles.svgContainer}>
            <SVG height={35} width={35} />
          </View>
        ))}
      </View>
      <BottomButtonsCard
        gradientButtonText={Strings.COMPLETED}
        triggerGradientButton={() => void {}}
        simpleButtonText={Strings.COLLECT_CASH_CHEQUE}
        triggerSimpleButton={() => void {}}
      />
    </LinearBackgroundWrapper>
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
    alignItems: 'center',
    height: hp(100),
    justifyContent: 'space-between',
  },
  image: { marginVertical: -hp(12) },
});
