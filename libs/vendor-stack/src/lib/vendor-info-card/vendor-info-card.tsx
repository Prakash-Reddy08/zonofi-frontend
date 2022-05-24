import { colors, GradientText, fontConfig } from '@zonofi/design-system';
import React, { useEffect } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import {
  getCustomerInvite,
  store,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import { Strings } from '@zonofi/helpers';

/* eslint-disable-next-line */
export interface VendorInfoCardProps {}

// eslint-disable-next-line no-empty-pattern
export const VendorInfoCard: React.FC<VendorInfoCardProps> = ({}) => {
  const custInviteData = getCustomerInvite(store.getState());
  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();

  useEffect(() => {
    if (custInviteData.seller?.workspaceId) {
      getWorkSpaceData(custInviteData.seller.workspaceId);
    }
  }, [custInviteData.seller?.workspaceId]);

  return (
    <View style={styles.cardStyle}>
      <Text style={styles.paymentStyle}>{Strings.PAYMENT_DETAILS.toLocaleUpperCase()}</Text>
      <GradientText text={workSpaceDetails.data?.businessDetails?.companyName || workSpaceDetails.data?.spaceName  } />
      <View style={styles.infoViewStyle}>
        <View style={styles.detailsViewStyle}>
          <Text style={[styles.fontStyle, styles.businessMobile]}>
            {workSpaceDetails.data?.businessDetails.mobile}
          </Text>
          <Text style={[styles.fontStyle, styles.businessDetails]}>
            {[
              workSpaceDetails.data?.businessDetails?.physicalAddress
                ?.apartment,
              workSpaceDetails.data?.businessDetails?.physicalAddress
                ?.neighborhood,
              workSpaceDetails.data?.businessDetails?.physicalAddress?.suburb,
              workSpaceDetails.data?.businessDetails?.physicalAddress?.city,
            ].filter(Boolean).length > 0 &&
              `${[
                workSpaceDetails.data?.businessDetails?.physicalAddress
                  ?.apartment,
                workSpaceDetails.data?.businessDetails?.physicalAddress
                  ?.neighborhood,
                workSpaceDetails.data?.businessDetails?.physicalAddress?.suburb,
                workSpaceDetails.data?.businessDetails?.physicalAddress?.city,
              ]
                .filter(Boolean)
                .join(', ')},`}
          </Text>
          <Text style={[styles.fontStyle, styles.businessDetails]}>
            {[
              workSpaceDetails.data?.businessDetails?.physicalAddress?.state,
              workSpaceDetails.data?.businessDetails?.physicalAddress?.postcode,
            ]
              .filter(Boolean)
              .join(', ')}
          </Text>
        </View>
        <View style={styles.buttonViewStyle}>
          {/* <Button
            variant={ButtonVariants.color_filled_action}
            text={Strings.EDIT.toLocaleUpperCase()}
            onPress={() => console.log('edit')}
            style={styles.editButtonStyle}
            textStyle={styles.editButtonTextStyle}
            fontSize={12}
          /> */}
        </View>
      </View>
      <View style={styles.HDivider} />
    </View>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    width: wp('90%'),
    marginVertical: hp('1%'),
  },
  fontStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
  },
  businessMobile: { color: colors.zonoGreen.color },
  businessDetails: { color: colors.zonoWhite.opacity80 },
  editButtonStyle: {
    color: colors.zonoWhite.color,
    borderRadius: 4,
    backgroundColor: colors.buttoncolor.green,
    paddingVertical: hp('0.5%'),
    paddingHorizontal: wp('1.5%'),
  },
  editButtonTextStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 12,
    letterSpacing: 2,
  },
  HDivider: {
    backgroundColor: colors.darkGreyBorderColor.color,
    width: '100%',
    marginVertical: hp('2%'),
    height: 1,
  },
  infoViewStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: hp('1%'),
    paddingTop:hp(1)
  },
  detailsViewStyle: { flexDirection: 'column', width: wp('60%') },
  buttonViewStyle: {
    alignSelf: 'flex-end',
  },
  paymentStyle:{
    fontSize:12,
    color:colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    letterSpacing: 1,
    paddingBottom:hp(1)
  }
});
