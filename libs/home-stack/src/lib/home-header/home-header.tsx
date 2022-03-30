import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Text, StyleSheet } from 'react-native';
import {
  colors,
  fontConfig,
  Header,
  SvgAsset,
  SVGS,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';

/* eslint-disable-next-line */
export interface HomeHeaderProps {}

// eslint-disable-next-line no-empty-pattern
export const HomeHeader: React.FC<HomeHeaderProps> = ({}) => {
  return (
    <Header
      title={Strings.ZONOFI}
      // headerLeft={
      //   <>
      //     <SvgAsset SVGComponent={SVGS.UserIcon} height={28} width={28} />
      //     <Text style={[styles.fontStyle, styles.leftStyle]}>Jenny</Text>
      //   </>
      // }
      // headerRight={
      //   <Text style={[styles.fontStyle, styles.rightStyle]}>5000</Text>
      // }
    />
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  fontStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    alignSelf: 'center',
  },
  leftStyle: {
    paddingHorizontal: wp('1%'),
  },
  rightStyle: {
    paddingHorizontal: wp('5%'),
    backgroundColor: colors.zCoinsBackground.color,
    lineHeight: hp('4%'),
    borderRadius: 6,
  },
});
