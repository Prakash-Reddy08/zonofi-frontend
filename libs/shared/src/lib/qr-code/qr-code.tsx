/* eslint-disable-next-line */
import { fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/seller-design-system';
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/seller-utilities';
import _ from 'lodash';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';

/* eslint-disable-next-line */
export interface QrCodeProps {
  qrImage: string;
}

export const QrCode: React.FC<QrCodeProps> = ({ qrImage }) => {
  const svgList = [
    { svg: Z_SVGS.GooglePay, height: hvp(33), width: wvp(37) },
    { svg: Z_SVGS.PhonePeLogo, height: hvp(36), width: wvp(36) },
    { svg: Z_SVGS.PaytmLogo, height: hvp(38), width: wvp(64) },
    { svg: Z_SVGS.BhimUpi, height: hvp(43), width: wvp(32) },
  ];

  return (
    <View style={styles.center}>
      <Image
        source={{
          uri: qrImage,
          width: wp(50),
          height: hp(50),
        }}
        style={styles.qrCode}
        resizeMode={'contain'}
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
