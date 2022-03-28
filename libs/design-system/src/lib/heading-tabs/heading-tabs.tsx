import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import { ShimmerPlaceHolder } from '@zonofi/design-system';
import { isWeb } from '@zonofi/helpers';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface HeadingTabsProps {
  headings: {
    tabName: string;
    selected?: boolean;
    badge?: boolean;
  }[];
  switchTabs: (selectedValue: string) => void;
  canViewTab?: boolean;
  canViewNewNotifyTag?:boolean;
}

export const HeadingTabs: React.FC<HeadingTabsProps> = ({
  headings,
  switchTabs,
  canViewTab,
  canViewNewNotifyTag
}) => {
  const { width } = useWindowDimensions();
  return (
    <View style={styles.headingStyle}>
      {headings.map((value, index) => {
        return (
          <ShimmerPlaceHolder
            shimmerStyle={{
              borderRadius: 10,
              height: hp('1.5%'),
              margin: hp('2%'),
              width: wp('12%'),
            }}
            visible={canViewTab}
          >
            <TouchableOpacity
              onPress={() => switchTabs(value.tabName)}
              key={index}
            >
              {value.selected ? (
                <Text
                  style={[
                    styles.headingTextStyle,
                    styles.headingTextWeb,
                    styles.headingSelected,
                    isWeb() && { lineHeight: hp('5%') },
                    {
                      width: width / (headings.length + 1),
                    },
                  ]}
                >
                  {value.tabName.toLocaleUpperCase()}
                </Text>
              ) : value.badge ? (
                <View
                  style={[
                    styles.tabStyle,
                    {
                      width: width / (headings.length + 1),
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.headingTextStyle,
                      isWeb()
                        ? styles.headingTextWeb
                        : styles.headingTextNative,
                    ]}
                  >
                    {value.tabName.toLocaleUpperCase()}
                  </Text>
                 {canViewNewNotifyTag ? <View style={styles.circle} />  : null } 
                </View>
              ) : (
                <Text
                  style={[
                    styles.headingTextStyle,
                    isWeb() ? styles.headingTextWeb : styles.headingTextNative,
                    {
                      width: width / (headings.length + 1),
                    },
                  ]}
                >
                  {value.tabName.toLocaleUpperCase()}
                </Text>
              )}
            </TouchableOpacity>
          </ShimmerPlaceHolder>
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
    color: colors.zonoWhite.color,
  },
  headingTextWeb: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    lineHeight: hp('7%'),
  },
  headingTextNative: {
    lineHeight: hp('5.5%'),
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontWeight: fontConfig.default.circularStdMedium.fontWeight,
  },
  headingSelected: {
    backgroundColor: colors.buttoncolor.green,
    borderRadius: 6,
    textAlign: 'center',
    lineHeight: hp('4%'),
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
  },
  headerShimmerStyle: {
    borderRadius: 10,
    height: hp('1.5%'),
    margin: hp('2%'),
    width: wp('12%'),
  },
});

export default HeadingTabs;
