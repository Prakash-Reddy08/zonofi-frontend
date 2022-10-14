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
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/zono-money-store';

/* eslint-disable-next-line */
export interface UserDetailsHeaderProps {}

// eslint-disable-next-line no-empty-pattern
export const UserDetailsHeader: React.FC<UserDetailsHeaderProps> = ({}) => {
  const customerInviteData = getCustomerInvite(store.getState());
  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();

  useEffect(() => {
    if (customerInviteData.buyer?.workspaceId) {
      getWorkSpaceData(customerInviteData.buyer.workspaceId);
    }
  }, [customerInviteData]);

  return (
    <Header
      headerLeft={
        <>
          <SvgAsset
            SVGComponent={SVGS.UserLogin}
            height={hp(2)}
            width={wp(6)}
          />
          <Text
            style={{
              fontSize: 14,
              color: colors.termscolor.green,
              fontFamily: fontConfig.default.circularStdMedium.fontFamily,
              fontWeight: fontConfig.default.circularStdMedium.fontWeight,
              alignContent: 'flex-start',
              paddingLeft: wp(1),
            }}
          >
            {`${Strings.WELCOME} ${
              workSpaceDetails?.data
                ? `${
                    workSpaceDetails.data?.businessDetails?.companyName ||
                    workSpaceDetails.data?.spaceName
                  }`
                : customerInviteData?.buyer?.name
            }`}
          </Text>
        </>
      }
      headerRight={
        <View style={styles.rightStyle}>
          <Text style={styles.fontStyle}>{Strings.ZONOMONEY}</Text>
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

  rightStyle: {
    paddingVertical: hp('1%'),
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingRight: wp(5),
  },
});
