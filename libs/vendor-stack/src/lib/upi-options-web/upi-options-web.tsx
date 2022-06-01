import { colors, fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface UpiOptionsWebProps {}

export const UpiOptionsWeb: React.FC<UpiOptionsWebProps> = () => {
  const upiSvgList = [
    {
      SVG: SVGS.GooglePay,
      intentUrl:
        'tez://upi/pay?pa=UPI@indus&pn=Zonoapp&tr=612827191&am=AMOUNT&cu=INR&mode=00&purpose=00&mc=5732&tn=612827191',
      text: Strings.GPAY,
    },
    {
      SVG: SVGS.PhonePeLogo,
      intentUrl:
        'phonepe://pay?pa=UPI@indus&pn=Zonoapp&tr=612826221&am=AMOUNT&cu=INR&mode=00&purpose=00&mc=5732&tn=612826221',
      text: Strings.PHONEPE,
    },
    {
      SVG: SVGS.PaytmLogo,
      intentUrl:
        'paytm://upi/pay?pa=UPI@indus&pn=Zonoapp&tr=612830521&am=AMOUNT&cu=INR&mode=00&purpose=00&mc=5732&tn=612830521',
      text: Strings.PAYTM,
    },
  ];
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {upiSvgList.map((value, index) => {
        return (
          <Pressable
            key={Math.random() * index * 100}
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.2 : 1,
              },
            ]}
          >
            <View style={{ flexDirection:'column', alignItems: 'center', justifyContent: 'center' }}>
              <SvgAsset SVGComponent={value.SVG} height={40} width={40} />
              <Text style={styles.text}>{value.text}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingTop: hp('2%'),
  },
});
