import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Text, StyleSheet, View } from 'react-native';
import {
  colors,
  fontConfig,
  Header,
  SvgAsset,
  SVGS,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import { getUserData, store, useGetZonoCoinsQuery } from '@zonofi/store';

/* eslint-disable-next-line */
export interface UserDetailsHeaderProps {}

// eslint-disable-next-line no-empty-pattern
export const UserDetailsHeader: React.FC<UserDetailsHeaderProps> = ({}) => {
  const user = getUserData(store.getState());
  const userName = getUserData(store.getState()).firstName;
  const { data } = useGetZonoCoinsQuery();
  return (
    <Header
      headerLeft={
        <>
          <SvgAsset
            SVGComponent={SVGS.UserLogin}
            height={hp(2.8)}
            width={wp(6)}
          />
          <Text
            style={{
              fontSize: 14,
              color: colors.termscolor.green,
              fontFamily: fontConfig.default.circularStdMedium.fontFamily,
              fontWeight: fontConfig.default.circularStdMedium.fontWeight,
              alignSelf: 'center',
              paddingLeft: wp(1),
            //   paddingHorizontal: wp('1%'),
            }}
          >
            {Strings.WELCOME}{userName}
          </Text>
        </>
      }
      headerRight={
        <View style={styles.rightStyle}>
          <Text style={styles.fontStyle}>{Strings.ZONO_MONEY}</Text>
        </View>
      }
    />
  );
};

export default UserDetailsHeader;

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
    paddingVertical: hp('1%'),
    borderRadius: 6,
    flexDirection: 'row',
  },
  welcomeStyle: {
    fontSize: 14,
    color: colors.termscolor.green,
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontWeight: fontConfig.default.circularStdMedium.fontWeight,
    alignSelf: 'center',
    paddingLeft: wp(1),
  },
});
