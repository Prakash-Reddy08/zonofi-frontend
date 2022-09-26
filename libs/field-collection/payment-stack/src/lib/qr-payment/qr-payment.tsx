import { fontConfig, SVGS } from '@zonofi/zono-money-design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { getQRCodeBase64, store } from '@zonofi/zono-money-store';
import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/zono-money-helpers';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface QrPaymentProps {}

export const QrPayment: React.FC<QrPaymentProps> = () => {
  const svgList = [
    SVGS.GooglePay,
    SVGS.PhonePeLogo,
    SVGS.PaytmLogo,
    SVGS.BhimUpi,
  ];

  const qrImage = getQRCodeBase64(store.getState());
  return (
    <View style={styles.center}>
      <Image
        source={{
          uri: qrImage,
          width: wp(50),
          height: hp(50),
        }}
        style={styles.image}
        resizeMode={'contain'}
      />
      <Text style={styles.scanQR}>{Strings.SCAN_QR_HURRY}</Text>
      <View style={styles.svgs}>
        {svgList.map((SVG, index) => (
          <View style={styles.svgContainer} key={index}>
            <SVG height={35} width={35} />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  scanQR: {
    color: colors.white.color,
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
  image: { marginVertical: -hp(9) },
  center: { alignItems: 'center' },
});
