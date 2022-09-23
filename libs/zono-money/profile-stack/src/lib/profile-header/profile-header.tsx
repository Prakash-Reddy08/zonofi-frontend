import {
  colors,
  fontConfig,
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
import React, { useEffect } from 'react';

import { Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ProfileHeaderProps {
  navigation: any;
  homeScreen?: boolean;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  navigation,
  homeScreen = false,
}) => {
  const { data } = useGetZonoCoinsQuery();

  const customerInviteData = getCustomerInvite(store.getState());
  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();

  useEffect(() => {
    if (customerInviteData.seller?.workspaceId) {
      getWorkSpaceData(customerInviteData.seller.workspaceId);
    }
  }, [customerInviteData]);

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.secondcolor,
        colors.blackLinearGradient.firstcolor,
      ]}
      style={styles.container}
    >
      <TouchableOpacity
        onPress={() => {
          navigation.openDrawer();
        }}
        style={styles.user}
      >
        <SvgAsset SVGComponent={SVGS.UserIcon} height={28} width={28} />
        <Text style={[styles.fontStyle]}>
          {workSpaceDetails?.data?.spaceName.split(' ')[0]}
        </Text>
      </TouchableOpacity>
      <Text style={styles.zonofi}>{Strings.ZONOFI.toLocaleUpperCase()}</Text>
      {!homeScreen ? (
        <TouchableOpacity style={styles.walletAmount}>
          <SVGS.ZonoCoin height={15} width={15} />
          <Text style={styles.fontStyle}>{data?.coins}</Text>
        </TouchableOpacity>
      ) : (
        <View style={{ width: wp(20), height: 35 }} />
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  fontStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    alignSelf: 'center',
    paddingLeft: 5,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  user: { flexDirection: 'row', alignItems: 'center' },
  zonofi: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 13,
    color: colors.zonoWhite.color,
  },
  walletAmount: {
    flexDirection: 'row',
    padding: 8,
    backgroundColor: colors.zCoinsBackground.color,
    borderRadius: 8,
    minWidth: wp(20),
    justifyContent: 'center',
  },
});
