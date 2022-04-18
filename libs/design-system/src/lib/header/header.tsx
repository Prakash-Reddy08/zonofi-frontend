import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import BackButton from '../back-button/back-button';

export enum HeaderVariants {
  web = 'web',
  native = 'native',
}

/* eslint-disable-next-line */
export interface HeaderProps {
  variant?: 'web' | 'native';
  title?: string;
  headerLeft?: React.ReactNode;
  headerRight?: React.ReactNode;
  navigation?: any;
}

export const Header: React.FC<HeaderProps> = ({
  variant = 'native',
  title,
  headerLeft,
  headerRight,
  navigation,
}) => {
  switch (variant) {
    case HeaderVariants.web:
      return (
        <LinearGradient
          colors={[
            colors.headerGradient.firstColor,
            colors.headerGradient.secondColor,
          ]}
          style={{
            flex: 1,
            width: wp('100%'),
            height: hp('12%'),
            justifyContent: 'space-between',
            marginBottom: hp('3%'),
            paddingTop: hp('5%'),
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <TouchableOpacity style={styles.side}>{headerLeft}</TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={styles.titleText}>
              {title && title.toLocaleUpperCase()}
            </Text>
          </View>
          <TouchableOpacity style={styles.side}>{headerRight}</TouchableOpacity>
        </LinearGradient>
      );
    case HeaderVariants.native:
      return (
        <LinearGradient
          colors={[
            colors.blackLinearGradient.secondcolor,
            colors.blackLinearGradient.firstcolor,
          ]}
          style={styles.container}
        >
          {headerLeft ? (
            <TouchableOpacity>{headerLeft}</TouchableOpacity>
          ) : (
            <BackButton navigation={navigation} />
          )}
          <TouchableOpacity>{headerRight}</TouchableOpacity>
        </LinearGradient>
      );
    default:
      return null;
  }
};

export default Header;

const styles = StyleSheet.create({
  side: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: wp('30%'),
  },
  titleContainer: { justifyContent: 'center' },
  titleText: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    letterSpacing: 2,
    fontSize: 14,
    textAlign: 'center',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
});
