import {
  colors,
  fontConfig,
  LinearBackgroundWrapper,
  SVGS,
} from '@zonofi/design-system';
import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Config from 'react-native-config';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import CountDown from 'react-native-countdown-component';
import { Strings } from '@zonofi/helpers';

export const UpiQRCodeScreen: React.FC<
  VendorStackNavProps<'UpiQRCodeScreen'>
> = () => {
  const FIVE_MINUTES = 300;

  const svgList = [
    SVGS.GooglePay,
    SVGS.PhonePeLogo,
    SVGS.PaytmLogo,
    SVGS.BhimUpi,
  ];
  return (
    <LinearBackgroundWrapper>
      <View style={styles.container}>
        <Text style={styles.paymentProcessing}>
          {Strings.PLEASE_WAIT_PAYMENT_PROCESSING}
        </Text>
        <Image
          source={{
            uri: Config.NX_BASE_64,
            width: wp(60),
            height: hp(60),
          }}
          style={styles.image}
          resizeMode={'contain'}
        />
        <CountDown
          until={FIVE_MINUTES}
          digitStyle={styles.digitBackgroundStyle}
          digitTxtStyle={styles.digitTextStyle}
          onFinish={() => {}}
          separatorStyle={styles.seperatorStyle}
          timeToShow={['M', 'S']}
          showSeparator
          timeLabels={{ m: '', s: '' }}
        />
        <Text style={styles.expireText}>{Strings.QR_CODE_WILL_EXPIRE}</Text>
        <View>
          <Text style={styles.scanQR}>{Strings.SCAN_QR_HURRY}</Text>
          <View style={styles.svgs}>
            {svgList.map((SVG) => (
              <View style={styles.svgContainer}>
                <SVG height={35} width={35} />
              </View>
            ))}
          </View>
        </View>
        <TouchableOpacity style={styles.cancelTouchable}>
          <Text style={styles.cancel}>{Strings.CHOOSE_ANOTHER_OPTION}</Text>
        </TouchableOpacity>
      </View>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
  },
  digitTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontSize: 30,
  },
  seperatorStyle: { color: 'white', marginTop: -4 },
  expireText: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 8,
  },
  cancel: {
    fontSize: 16,
    ...fontConfig.default.circularStdMedium,
    color: colors.zonoGreen.color,
  },
  paymentProcessing: {
    color: colors.zonoWhite.color,
    ...fontConfig.default.circularStdBold,
    fontSize: 18,
    textAlign: 'center',
    paddingHorizontal: wp(10),
    marginBottom: hp(5),
  },
  scanQR: {
    color: colors.zonoWhite.color,
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: wp(5),
    paddingTop: hp(5),
  },
  svgs: {
    flexDirection: 'row',
    marginTop: hp(5),
    alignSelf: 'center',
  },
  svgContainer: { paddingHorizontal: wp(5) },
  cancelTouchable: { marginTop: hp(10) },
  container: { alignItems: 'center' },
  image: { marginVertical: -hp(12) },
});
