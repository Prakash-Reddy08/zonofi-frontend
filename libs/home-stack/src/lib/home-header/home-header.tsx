import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Text } from 'react-native';
import { colors, fontConfig, Header, SVGS } from '@zonofi/design-system';
import { isWeb } from '@zonofi/helpers';

/* eslint-disable-next-line */
export interface HomeHeaderProps {}

export const HomeHeader: React.FC<HomeHeaderProps> = ({}) => {
  return (
    <Header
      title={'zonofi'}
      headerLeft={
        <>
          {isWeb() ? <img src={SVGS.UserIcon} /> : <SVGS.UserIcon />}
          <Text
            style={{
              paddingHorizontal: wp('1%'),
              alignSelf: 'center',
              fontSize: 14,
              fontFamily: fontConfig.default.circularStdRegular.fontFamily,
              fontWeight: fontConfig.default.circularStdRegular.fontWeight,
              color: colors.zonoWhite.color,
            }}
          >
            Jenny
          </Text>
        </>
      }
      headerRight={
        <Text
          style={{
            color: colors.zonoWhite.color,
            paddingHorizontal: wp('5%'),
            alignSelf: 'center',
            fontSize: 14,
            fontFamily: fontConfig.default.circularStdRegular.fontFamily,
            fontWeight: fontConfig.default.circularStdRegular.fontWeight,
            backgroundColor: colors.zCoinsBackground.color,
            lineHeight: hp('4%'),
            borderRadius: 6,
          }}
        >
          5000
        </Text>
      }
    />
  );
};

export default HomeHeader;
