import React, { useEffect } from 'react';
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
} from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import {
  getCustomerInvite,
  store,
  useGetZonoCoinsQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/zono-money-store';

/* eslint-disable-next-line */
export interface HomeHeaderProps {}

// eslint-disable-next-line no-empty-pattern
export const HomeHeader: React.FC<HomeHeaderProps> = ({}) => {
  const customerInviteData = getCustomerInvite(store.getState());
  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  const { data } = useGetZonoCoinsQuery();

  useEffect(() => {
    if (customerInviteData.seller?.workspaceId) {
      getWorkSpaceData(customerInviteData.seller.workspaceId);
    }
  }, [customerInviteData]);

  return (
    <Header
      title={Strings.ZONOFI}
      headerLeft={
        <View style={styles.leftStyle}>
          <SvgAsset SVGComponent={SVGS.UserIcon} height={28} width={28} />
          <Text style={[styles.fontStyle]}>{` ${
            workSpaceDetails?.data?.spaceName.split(' ')[0]
          }`}</Text>
        </View>
      }
      headerRight={
        <View style={styles.rightStyle}>
          <SvgAsset SVGComponent={SVGS.ZonoCoin} height={15} width={15} />
          <Text style={styles.fontStyle}>{data?.coins}</Text>
        </View>
      }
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
    paddingLeft: wp(3),
    paddingVertical: hp('1%'),
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  rightStyle: {
    paddingHorizontal: wp('5%'),
    backgroundColor: colors.zCoinsBackground.color,
    paddingVertical: hp('1%'),
    borderRadius: 6,
    flexDirection: 'row',
  },
});
