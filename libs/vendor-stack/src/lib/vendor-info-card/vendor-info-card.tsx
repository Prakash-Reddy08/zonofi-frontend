import {
  colors,
  ZCard,
  GradientText,
  fontConfig,
  ButtonVariants,
  Button,
} from '@zonofi/design-system';

import React, { useEffect } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import { getCustomerInvite, store, useGetWorkSpaceDetailsByIdQuery, useLazyGetWorkSpaceDetailsByIdQuery } from '@zonofi/store';
import { Strings } from '@zonofi/helpers';

/* eslint-disable-next-line */
export interface VendorInfoCardProps {}

// eslint-disable-next-line no-empty-pattern
export const VendorInfoCard: React.FC<VendorInfoCardProps> = ({}) => {
  const custInviteData = getCustomerInvite(store.getState())
  const [getWorkSpaceData, workSpaceDetails] = useLazyGetWorkSpaceDetailsByIdQuery();

  useEffect(() => {
    if(custInviteData.seller?.workspaceId){
      getWorkSpaceData(custInviteData.seller.workspaceId)
    }
  }, [custInviteData.seller?.workspaceId])
  
  return (
    <View style={styles.container}>
      <ZCard style={styles.cardStyle}>
        <GradientText
          colors={[
            colors.textLinearGradient.firstcolor,
            colors.textLinearGradient.secondcolor,
            colors.textLinearGradient.thirdcolor,
          ]}
          size={20}
        >
          {workSpaceDetails.data?.spaceName}
        </GradientText>
        <View style={styles.HDivider} />
        <View style={styles.infoContainer}>
          <View style={styles.columnOne}>
            <Text style={[styles.fontStyle, styles.businessMobile]}>
              {workSpaceDetails.data?.businessDetails.mobile}
            </Text>
            <Text style={[styles.fontStyle, styles.businessDetails]}>
              {workSpaceDetails.data?.businessDetails?.gstin}
            </Text>
          </View>
          <View style={styles.columnTwo} />
        </View>
        <View style={styles.columnTwo}>
          <Button
            variant={ButtonVariants.color_filled_action}
            text={Strings.EDIT.toLocaleUpperCase()}
            onPress={() => console.log('edit')}
            style={styles.editButtonStyle}
            textStyle={styles.editButtonTextStyle}
          />
        </View>
      </ZCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp('10%'),
  },
  cardStyle: {
    justifyContent: 'center',
    flexDirection: 'row',
    marginHorizontal: wp('2%'),
    marginVertical: hp('3%'),
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('3%'),
    borderRadius: 10,
    backgroundColor: 'black',
    width: wp('90%'),
    borderColor: 'transparent',
  },
  HDivider: {
    backgroundColor: 'opacity50',
    width: '100%',
    marginVertical: hp('2%'),
    height: 1,
  },
  fontStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
  },
  editButtonStyle: {
    color: colors.zonoWhite.color,
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 'auto',
    borderRadius: 4,
    paddingVertical: 5,
    paddingHorizontal: 11,
    backgroundColor: colors.buttoncolor.green,
    borderWidth: 0.7,
  },
  editButtonTextStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 10,
  },
  businessMobile: { color: colors.zonoGreen.color },
  businessDetails: { color: colors.zonoWhite.color },
  infoContainer: { flexDirection: 'row' },
  columnOne: { flex: 2 },
  columnTwo: { flex: 1 },
});

export default VendorInfoCard;
