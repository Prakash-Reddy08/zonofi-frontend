import { fontConfig, SVGS, ZCard } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export interface Collect {}

export const Collect: React.FC<Collect> = ({}) => {
  let CustomerListData = ['1', '2', '3', '4', '1', '2', '3', '4'];

  const renderCustomerList = () => {
    return (
      <>
        {
          <View style={styles.secondaryContainerCustomer}>
            <ZCard style={styles.cardStyle}>
              <View style={styles.sectionStyle}>
                <View style={styles.columnLeft}>
                  <Text numberOfLines={3} style={[styles.outstandingTextStyle]}>
                    Amerish interior Amerish
                  </Text>
                  <Text style={[styles.dueDateTextStyles]}>
                    {Strings.LAST_PAID_ON} 15th january
                  </Text>
                </View>
                <View style={styles.columnRight}>
                  <View style={styles.OverDueViewStyles}>
                    <Text style={styles.overduoTextStyle}>
                      {Strings.OVERDUE}
                    </Text>
                    <Text>{`  `}</Text>
                    <Text
                      numberOfLines={7}
                      style={[styles.outstandingTextStyle]}
                    >
                      ₹150000
                    </Text>
                  </View>
                  <Text style={[styles.dueDateTextStyles]}>
                    {Strings.DUE_DATE_} 5th June
                  </Text>
                </View>
              </View>
            </ZCard>
          </View>
        }
      </>
    );
  };
  return (
    <View style={styles.mainPrimaryContainerStyle}>
      <View style={styles.container}>
        <View style={styles.primaryConatiner}>
          <Text style={styles.primaryHeaderStyle}>{Strings.COLLECT}</Text>

          <View style={styles.secondaryContainer}>
            <Text numberOfLines={1} style={styles.secondaryTextAddress}>
              Banjara Hills Road No.11
            </Text>
            <Text style={styles.secondaryChnagesTextStyle}>
              {Strings.CHANGES}
            </Text>
          </View>
        </View>

        <View style={styles.iconContainerView}>
          <View style={styles.iconContainer}>
            <SVGS.Share height="17px" />
          </View>
        </View>
      </View>

      <Text style={styles.listTextSecondaryHeader}>
        {Strings.LIST_OF_CUSTOMERS} Banjara Hills Road No.11
        {'\n'}
      </Text>

      <FlatList
        data={CustomerListData}
        keyExtractor={(item) => `key-${item}`}
        renderItem={renderCustomerList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainPrimaryContainerStyle: {
    paddingBottom: hp('3%'),
  },
  OverDueViewStyles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dueDateTextStyles: { fontSize: 14, color: 'white', fontWeight: '400' },
  overduoTextStyle: {
    color: 'white',
    borderColor: 'red',
    borderWidth: 1,
    backgroundColor: 'red',
    alignSelf: 'center',
    paddingLeft: wp('1.5%'),
    paddingRight: wp('1.5%'),
    fontWeight: '600',
    fontSize: 10,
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
  sectionStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardStyle: {
    width: wp('94%'),
    backgroundColor: '#232630',
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('3%'),
    borderRadius: 10,
  },
  scrollViewMainContainer: {
    borderColor: 'red',
    borderWidth: 1,
    height: hp('20%'),
    overflow: 'scroll',
  },

  container: {
    // height: hp('7%'),
    width: wp('100%'),
    backgroundColor: '#13151A',
    padding: 5,
    flexDirection: 'row',
    paddingBottom: 6,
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
