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
import { isWeb } from '@zonofi/helpers';


/* eslint-disable-next-line */
export interface HeadingTabsProps {
  headings: {
    tabName: string;
    selected?: boolean;
    badge?: boolean;
  }[];
  switchTabs: (selectedValue: string) => void;
  canViewTab?:boolean;
}

export const HeadingTabs: React.FC<HeadingTabsProps> = ({
  headings,
  switchTabs,
  canViewTab
}) => {
  // const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient)
  return (
    <View style={styles.headingStyle}>
      {headings.map((value, index) => {
        return (
          <Shimmer_PlaceHolder style={{borderRadius:10,height:hp('1.5%'),margin:hp('2%'),width:wp('12%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]} visible={canViewTab}>
          <TouchableOpacity
            onPress={() => switchTabs(value.tabName)}
            key={index}
          >
            {value.selected ? (
               <Shimmer_PlaceHolder style={{borderRadius:10,height:hp('1.5%'),margin:hp('2%'),width:wp('12%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}>
              {/* <ShimmerPlaceholder  stopAutoRun={false} style={{borderRadius:10,height:hp('1.5%'),margin:hp('2%'),width:wp('12%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}> */}
              {/* <Text style={styles.headingSelected}> */}
              <Text
                style={[
                  styles.headingTextStyle,
                  styles.headingTextWeb,
                  styles.headingSelected,
                  isWeb() && { lineHeight: hp('5%') },
                ]}
              >
                {value.tabName.toLocaleUpperCase()}
              </Text>
              {/* </ShimmerPlaceholder> */}
              </Shimmer_PlaceHolder>
            ) : value.badge ? (
              <View style={styles.tabStyle}>
                <Shimmer_PlaceHolder style={{borderRadius:10,height:hp('1.5%'),margin:hp('2%'),width:wp('12%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}>
                {/* <ShimmerPlaceholder stopAutoRun={false} style={{borderRadius:10,height:hp('1.5%'),margin:hp('2%'),width:wp('12%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}> */}
                {/* <Text style={styles.headingTextStyle}> */}
                <Text
                  style={[
                    styles.headingTextStyle,
                    isWeb() ? styles.headingTextWeb : styles.headingTextNative,
                  ]}
                >
                  {value.tabName.toLocaleUpperCase()}
                </Text>
                {/* </ShimmerPlaceholder> */}
                </Shimmer_PlaceHolder>
                <View style={styles.circle} />
              </View>
            ) : (
              // <ShimmerPlaceholder stopAutoRun={false} style={{borderRadius:10,height:hp('1.5%'),margin:hp('2%'),width:wp('8%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]}>
              <Shimmer_PlaceHolder style={{borderRadius:10,height:hp('1.5%'),margin:hp('2%'),width:wp('8%')}} shimmerColors={[colors.containerColor.color,colors.cardBackgrounds.darkgrey70opacity]} >
              {/* <Text style={styles.headingTextStyle}> */}
              <Text
                style={[
                  styles.headingTextStyle,
                  isWeb() ? styles.headingTextWeb : styles.headingTextNative,
                  {
                    width: wp('21%'),
                  },
                ]}
              >
                {value.tabName.toLocaleUpperCase()}
              </Text>
              {/* // </ShimmerPlaceholder> */}
              </Shimmer_PlaceHolder>
            )}
          </TouchableOpacity>
          </Shimmer_PlaceHolder>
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
