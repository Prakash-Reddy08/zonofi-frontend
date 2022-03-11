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
          <TouchableOpacity
            onPress={() => switchTabs(value.tabName)}
            key={index}
          >
            {value.selected ? (
              <Text style={[styles.headingTextStyle, styles.headingSelected]}>
                {value.tabName.toLocaleUpperCase()}
              </Text>
            ) : value.badge ? (
              <View style={styles.tabStyle}>
                <Text style={styles.headingTextStyle}>
                  {value.tabName.toLocaleUpperCase()}
                </Text>
                <View style={styles.circle} />
              </View>
            ) : (
              <Text
                style={[
                  styles.headingTextStyle,
                  {
                    width: wp('21%'),
                  },
                ]}
              >
                {value.tabName.toLocaleUpperCase()}
              </Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  headingStyle: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: colors.cardBackgrounds.darkgrey,
    borderRadius: 10,
    marginBottom: hp('3%'),
    alignItems: 'center',
  },
  headingTextStyle: {
    textAlign: 'center',
    lineHeight: hp('7%'),
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
  },
  headingSelected: {
    backgroundColor: colors.buttoncolor.green,
    borderRadius: 6,
    textAlign: 'center',
    lineHeight: hp('5%'),
    width: wp('21%'),
  },
  circle: {
    backgroundColor: 'red',
    borderRadius: 3,
    width: 6,
    height: 6,
    alignSelf: 'center',
    marginTop: hp('-1.5%'),
    marginLeft: wp('0.2%'),
  },
  tabStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: wp('21%'),
  },
});

export default HeadingTabs;
