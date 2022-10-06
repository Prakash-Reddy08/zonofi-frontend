/* eslint-disable-next-line */
import { fontConfig, SVGS } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/seller-design-system';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/seller-utilities';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface QrCodeProps {
  qrImage: string;
}

export const QrCode: React.FC<QrCodeProps> = (qrImage) => {
  const svgList = [
    { svg: SVGS.GooglePay, height: 33, width: 37 },
    { svg: SVGS.PhonePeLogo, height: 36, width: 36 },
    { svg: SVGS.PaytmLogo, height: 38, width: 64 },
    { svg: SVGS.BhimUpi, height: 43, width: 32 },
  ];

  return (
    <View style={styles.center}>
      {/* <Image
        source={{
          uri: qrImage,
          width: wp(50),
          height: hp(50),
        }}
        style={styles.image}
        resizeMode={'contain'}
      /> */}
      <SVGS.QRCode
        //@ts-ignore
        height={220}
        width={220}
        style={styles.qrCode}
      />
      <Text style={styles.scanQR}>{Strings.SCAN_QR_HURRY}</Text>
      <View style={styles.svgs}>
        {svgList.map((SVG, index) => (
          <View style={styles.svgContainer} key={index}>
            <SVG.svg
              //@ts-ignore
              height={SVG.height}
              width={SVG.width}
            />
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
  svgContainer: {
    paddingHorizontal: wp(5),
    borderRadius: 20,
  },
  center: { alignItems: 'center', marginTop: hp(3) },
  qrCode: {
    marginBottom: hp(1),
  },
});
