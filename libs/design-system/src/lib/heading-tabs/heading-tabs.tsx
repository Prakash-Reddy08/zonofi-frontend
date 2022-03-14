import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ButtonVariants, Button } from '../button/button';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
// import { Shimmer_PlaceHolder } from '@zonofi/design-system';
// import ShimmerPlaceholder,{ createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
// import LinearGradient  from 'react-native-linear-gradient';
import { Shimmer_PlaceHolder } from '@zonofi/design-system';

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
  // const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient)
  return (
    <View style={styles.headingStyle}>
      {headings.map((value, index) => {
        return (
          <TouchableOpacity
            onPress={() => switchTabs(value.tabName)}
            key={index}
            style={styles.container}
          >
            {value.selected ? (
               <Shimmer_PlaceHolder style={{borderRadius:10,margin:hp('2%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}>
              {/* <ShimmerPlaceholder  stopAutoRun={false} style={{borderRadius:10,height:hp('1.5%'),margin:hp('2%'),width:wp('12%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}> */}
              <Text style={styles.headingSelected}>
                {value.tabName.toLocaleUpperCase()}
              </Text>
              {/* </ShimmerPlaceholder> */}
              </Shimmer_PlaceHolder>
            ) : value.badge ? (
              <View style={styles.tabStyle}>
                <Shimmer_PlaceHolder style={{borderRadius:10,margin:hp('2%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}>
                {/* <ShimmerPlaceholder stopAutoRun={false} style={{borderRadius:10,height:hp('1.5%'),margin:hp('2%'),width:wp('12%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}> */}
                <Text style={styles.headingTextStyle}>
                  {value.tabName.toLocaleUpperCase()}
                </Text>
                {/* </ShimmerPlaceholder> */}
                </Shimmer_PlaceHolder>
                <View style={styles.circle} />
              </View>
            ) : (
              // <ShimmerPlaceholder stopAutoRun={false} style={{borderRadius:10,height:hp('1.5%'),margin:hp('2%'),width:wp('8%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}>
              <Shimmer_PlaceHolder style={{borderRadius:10,margin:hp('2%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}>
              <Text style={styles.headingTextStyle}>
                {value.tabName.toLocaleUpperCase()}
              </Text>
              {/* // </ShimmerPlaceholder> */}
              </Shimmer_PlaceHolder>
            )}
          </TouchableOpacity>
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
    marginBottom: hp('3%'),
    alignItems: 'center',
    paddingHorizontal: wp('1%'),
  },
  container: {
    width: wp('25%'),
    flex: 1,
    // paddingVertical: hp('1%'),
  },
  headingTextStyle: {
    textAlign: 'center',
    color: colors.zonoWhite.opacity50,
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    lineHeight: hp('5%'),
  },
  headingSelected: {
    letterSpacing: 2,
    // paddingVertical: hp('1%'),
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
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
    marginTop: hp('1.5%'),
  },
  tabStyle: { flexDirection: 'row', justifyContent: 'center' },
});

export default HeadingTabs;
