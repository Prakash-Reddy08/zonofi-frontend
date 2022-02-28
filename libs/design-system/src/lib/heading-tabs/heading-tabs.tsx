import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ButtonVariants, Button } from '../button/button';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface HeadingTabsProps {
  headings: {
    tabName: string;
    selected?: boolean;
    badge?: boolean;
  }[];
  switchTabs: (selectedValue: string) => void;
}

export const HeadingTabs: React.FC<HeadingTabsProps> = ({
  headings,
  switchTabs,
}) => {
  return (
    <View style={styles.headingStyle}>
      {headings.map((value, index) => {
        return (
          <View style={styles.container} key={index}>
            <TouchableOpacity onPress={() => switchTabs(value.tabName)}>
              {value.selected ? (
                <Text style={[styles.headingSelected]}>{value.tabName}</Text>
              ) : value.badge ? (
                <View style={styles.tabStyle}>
                  <Text style={styles.headingTextStyle}>{value.tabName}</Text>
                  <View style={styles.circle} />
                </View>
              ) : (
                <Text style={styles.headingTextStyle}>{value.tabName}</Text>
              )}
            </TouchableOpacity>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  headingStyle: {
    backgroundColor: colors.cardBackgrounds.darkgrey,
    justifyContent: 'space-between',
    flexDirection: 'row',
    borderRadius: 10,
    textAlignVertical: 'center',
    marginBottom: hp('3%'),
    // alignItems: 'center',
  },
  container: {
    flex: 1,
    paddingHorizontal: wp('2%'),
    paddingVertical: hp('2%'),
  },
  headingTextStyle: {
    // textAlign: 'center',
    textTransform: 'uppercase',
    color: colors.zonoWhite.opacity50,
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  headingSelected: {
    letterSpacing: 2,
    paddingBottom: hp('1%'),
    paddingTop: hp('1%'),
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    textTransform: 'uppercase',
    color: colors.zonoWhite.color,
    backgroundColor: colors.buttoncolor.green,
    borderRadius: 6,
    textAlign: 'center',
  },
  circle: {
    backgroundColor: 'red',
    borderRadius: 3,
    width: 6,
    height: 6,
  },
  buttonStyle: {
    backgroundColor: colors.buttoncolor.green,
    borderRadius: 6,
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('2%'),
    marginVertical: hp('1%'),
    marginHorizontal: wp('2%'),
  },
  buttonTextStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    textTransform: 'uppercase',
  },
  tabStyle: { flexDirection: 'row', justifyContent: 'center' },
});

export default HeadingTabs;
