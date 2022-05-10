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

/* eslint-disable-next-line */
export interface HeaderProps {
  title?: string;
  headerLeft?: React.ReactNode;
  headerRight?: React.ReactNode | string;
  navigation?: any;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  headerLeft,
  headerRight,
  navigation,
}) => {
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
      <TouchableOpacity style={[styles.side,styles.paddingAlignment]}>{headerRight}</TouchableOpacity>
    </LinearGradient>
  );
};

export default Header;

const styles = StyleSheet.create({
  side: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: wp('55%'),
    paddingLeft:wp(2)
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
  paddingAlignment:{
    paddingRight:wp(4),
    width:wp('30%')
  }
});
