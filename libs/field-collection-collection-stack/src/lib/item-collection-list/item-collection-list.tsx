import { fontConfig } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ItemCollectionListProps {
  amount: string;
  name: string;
  lastPaidDate: string;
  dueDate: string;
}

export const ItemCollectionList: React.FC<ItemCollectionListProps> = ({
  amount,
  name,
  lastPaidDate,
  dueDate,
}) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.sectionStyle}>
        <View style={styles.columnLeft}>
          <Text numberOfLines={3} style={[styles.outstandingTextStyle]}>
            {name}
          </Text>
          <Text style={[styles.text]}>
            {Strings.LAST_PAID_ON.replace('X', lastPaidDate)}
          </Text>
        </View>
        <View style={styles.columnRight}>
          <View style={styles.amountContainer}>
            <View style={styles.overdueContainer}>
              <Text style={styles.overdue}>{Strings.OVERDUE}</Text>
            </View>
            <Text numberOfLines={7} style={[styles.outstandingTextStyle]}>
              {Strings.AMOUNT_RUPPES.replace('X', amount)}
            </Text>
          </View>
          <Text style={[styles.text]}>
            {Strings.FC_DUE_DATE.replace('X', dueDate)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  mainPrimaryContainerStyle: {
    paddingBottom: hp('3%'),
  },
  overdueContainer: {
    justifyContent: 'center',
    paddingHorizontal: wp(1),
    backgroundColor: colors.frenchRaspberry.color,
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
    color: colors.white.color,
  },
  overdue: {
    color: colors.white.color,
    fontSize: 10,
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
  sectionStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  container: {
    backgroundColor: colors.charlestonGrey.color,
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
