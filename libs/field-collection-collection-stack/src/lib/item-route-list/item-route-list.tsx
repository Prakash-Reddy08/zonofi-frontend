import { colors, fontConfig, SVGS } from '@zonofi/design-system';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Checkbox } from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ItemRouteListProps {
  address: string;
  setRoute: any;
  route: any;
}

export const ItemRouteList: React.FC<ItemRouteListProps> = ({
  setRoute,
  address,
  route,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => {
        setRoute({
          status: true,
          selectedRoute: address,
        });
      }}
    >
      <View style={styles.sectionStyle}>
        <View style={styles.sectionStyle}>
          <View
            style={{
              padding: 2,
            }}
          >
            <SVGS.Share height="17px" />
          </View>
          <Text
            style={
              address === route.selectedRoute
                ? styles.outstandingTextStyleSelected
                : styles.outstandingTextStyleNotSelected
            }
          >
            {address}
          </Text>

          <View style={styles.checkBoxStyles}>
            {address === route.selectedRoute && (
              <Checkbox
                color={colors.termscolor.green}
                uncheckedColor={colors.containerColor.color}
                status={'checked'}
              />
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ItemRouteList;

const styles = StyleSheet.create({
  checkBoxStyles: {
    marginTop: hp('-0.7%'),
    width: wp('7%'),
  },
  outstandingTextStyleNotSelected: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: 'white',
    fontSize: 18,
    width: wp('67%'),
  },
  outstandingTextStyleSelected: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: '#64E6BA',
    fontSize: 18,
    width: wp('67%'),
  },
  sectionStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  mainPrimaryContainerStyle: {
    paddingBottom: hp('3%'),
  },
  overdueContainer: {
    justifyContent: 'center',
    paddingHorizontal: wp(1),

    borderRadius: 4,
    marginRight: wp(1),
  },
  amountContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  text: {
    fontSize: 14,
    ...fontConfig.default.circularStdRegular,
  },

  secondaryContainerCustomer: {
    alignSelf: 'center',
    marginTop: 7,
  },
  overDueBalanceStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: 'red',
    textAlign: 'right',
  },
  subOverDueTextShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 5,
    width: wp('10%'),
    alignSelf: 'flex-end',
  },
  overDueTextStyle: {
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontWeight: fontConfig.default.circularStdMedium.fontWeight,
    color: 'white',
    textAlign: 'right',
    fontSize: 12,
  },
  subTextShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 10,
    width: wp('15%'),
    alignSelf: 'flex-end',
    borderColor: 'red',
    borderWidth: 1,
  },
  columnRight: {
    alignContent: 'flex-end',
    width: wp('38%'),
    alignItems: 'flex-end',
  },
  cardShimmerStyle: {
    borderRadius: 10,
    height: hp('1.5%'),
    marginBottom: hp(2),
    width: wp('45%'),
  },
  outstandingTextStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: 'white',
    fontSize: 18,
  },
  outstandingBalanceStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: 'white',
    fontSize: 14,
  },
  cashShimmerStyle: {
    borderRadius: 10,
    height: hp('3.5%'),
    marginBottom: hp(3.5),
    width: wp('30%'),
  },
  columnLeft: {
    flexDirection: 'column',
    width: wp('47%'),
    justifyContent: 'space-between',
  },

  container: {
    backgroundColor: '#232630',
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('3%'),
    borderRadius: 10,
    marginVertical: hp(1),
  },
  scrollViewMainContainer: {
    borderColor: 'red',
    borderWidth: 1,
    height: hp('20%'),
    overflow: 'scroll',
  },

  primaryHeaderStyle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 24,
    marginLeft: wp('4.6%'),
    width: wp('20%'),
  },
  secondaryContainer: {
    flexDirection: 'row',
    width: wp('80%'),
    marginLeft: '4.6%',
    flexWrap: 'wrap',
  },
  secondaryTextAddress: {
    color: 'white',
    fontSize: 12,
    paddingLeft: wp('1.2%'),
  },
  secondaryChnagesTextStyle: {
    color: '#64E6BA',
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 12,
    paddingLeft: wp('1.3%'),
  },
  listTextSecondaryHeader: {
    color: 'white',
    width: wp('96%'),
    marginTop: 17,
    fontSize: 14,
    paddingLeft: wp('6.4%'),
  },
  iconContainer: {
    width: wp('11%'),
    backgroundColor: '#232630',
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    height: hp('3.9%'),
    borderRadius: 3,
  },
  iconContainerView: {
    width: wp('14%'),
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  primaryConatiner: {
    width: wp('84%'),
  },
});
