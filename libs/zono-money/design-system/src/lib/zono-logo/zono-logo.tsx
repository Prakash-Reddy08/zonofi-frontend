import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../colors/colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { isWeb, Strings } from '@zonofi/zono-money-helpers';
import { fontConfig } from '../fonts/fonts';
import { SVGS } from '../assets';

/* eslint-disable-next-line */
export interface ZonoLogoProps {
  align:
    | 'row'
    | 'column'
    | 'fieldCollectionRow'
    | 'fieldCollectionColumn'
    | 'fieldCollection'
    | 'sellerApp'
    | 'latest'
    | 'latest-title';
}

export const ZonoLogo: React.FC<ZonoLogoProps> = ({ align }) => {
  switch (align) {
    case 'row':
      return (
        <View style={styles.logoRowContainer}>
          <View style={styles.rectangleRow}>
            {isWeb() ? (
              <img src={SVGS.ZonoFiLogo} height={47} width={45} />
            ) : (
              //@ts-ignore
              <SVGS.ZonoFiLogo height={47} width={45} />
            )}
          </View>
          <Text style={styles.logoRowText}>
            {Strings.ZONOFI.toLocaleUpperCase()}
          </Text>
        </View>
      );
    case 'column':
      return (
        <View style={styles.logoContainer}>
          <View style={styles.rectangle}>
            {isWeb() ? <img src={SVGS.ZonoFiLogo} /> : <SVGS.ZonoFiLogo />}
          </View>
          {isWeb() ? (
            <Text style={[styles.logoText, { marginTop: hp('2%') }]}>
              {Strings.ZONOFI.toLocaleUpperCase()}
            </Text>
          ) : (
            <Text style={styles.logoText}>
              {Strings.ZONOFI.toLocaleUpperCase()}
            </Text>
          )}
        </View>
      );
    case 'fieldCollectionRow':
      return (
        <View style={styles.logoContainer}>
          {isWeb() ? (
            <img src={SVGS.ZonoFieldCollectionOtpLogo} />
          ) : (
            <SVGS.ZonoFieldCollectionOtpLogo />
          )}
        </View>
      );
    case 'fieldCollectionColumn':
      return (
        <View style={styles.logoContainer}>
          {isWeb() ? (
            <img src={SVGS.ZonoFieldCollectionLogo} />
          ) : (
            <SVGS.ZonoFieldCollectionLogo />
          )}
        </View>
      );
    case 'sellerApp':
      return (
        <View style={styles.logoContainer}>
          {isWeb() ? (
            <img src={SVGS.ZonoSellerLogo} />
          ) : (
            //@ts-ignore
            <SVGS.ZonoSellerLogo height={80} width={80} />
          )}
        </View>
      );
    case 'latest':
      return (
        <View style={styles.logoContainer}>
          {isWeb() ? (
            <img src={SVGS.ZonoLogoLatest} />
          ) : (
            //@ts-ignore
            <SVGS.ZonoLogoLatest height={95} width={95} />
          )}
        </View>
      );
    case 'latest-title':
      return (
        <View style={styles.logoContainer}>
          {isWeb() ? (
            <img src={SVGS.ZonoLogoWithTitle} />
          ) : (
            //@ts-ignore
            <SVGS.ZonoLogoWithTitle height={165} width={120} />
          )}
        </View>
      );
    default:
      return (
        <View style={styles.logoContainer}>
          <View style={styles.rectangle}>
            {isWeb() ? (
              <img src={SVGS.ZonoLogoLatest} />
            ) : (
              <SVGS.ZonoLogoLatest />
            )}
          </View>
          <Text style={styles.logoText}>
            {Strings.ZONOFI.toLocaleUpperCase()}
          </Text>
        </View>
      );
  }
};

const styles = StyleSheet.create({
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp('10%'),
    marginBottom: hp('4%'),
    color: colors.blackLinearGradient.secondcolor,
  },
  logoText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 18,
    justifyContent: 'center',
    letterSpacing: 3,
    marginTop: hp(2),
  },
  rectangle: {
    height: 103,
    width: 103,
    backgroundColor: colors.blackLinearGradient.secondcolor,
    borderRadius: 33,
  },
  logoRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp('10%'),
    marginBottom: hp('4%'),
    color: colors.blackLinearGradient.secondcolor,
  },
  logoRowText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 18,
    justifyContent: 'center',
    letterSpacing: 3,
    marginLeft: wp(2),
  },
  rectangleRow: {
    height: 44,
    width: 44,
    backgroundColor: colors.blackLinearGradient.secondcolor,
    borderRadius: 10,
  },
});
