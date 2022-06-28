import { fontConfig } from '@zonofi/design-system';
import { colors, ShimmerText } from '@zonofi/field-collection-design-system';
import { ShimmerTextRefObject, Strings } from '@zonofi/helpers';
import moment from 'moment';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ItemCollectionListProps {
  amount: number;
  name: string;
  lastPaidDate: string | undefined;
  dueDate: string | undefined;
}

export const ItemCollectionList: React.FC<ItemCollectionListProps> = ({
  amount,
  name,
  lastPaidDate,
  dueDate,
}) => {
  const [show, setShow] = React.useState(false);
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);
  const ref4 = React.useRef<ShimmerTextRefObject>(null);
  const diff = moment().diff(moment(dueDate), 'days');

  React.useEffect(() => {
    setTimeout(() => {
      ref1.current?.show();
      ref2.current?.show();
      ref3.current?.show();
      ref4.current?.show();
      if (diff > 0) {
        setShow(true);
      }
    }, 800);
  }, []);

  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.sectionStyle}>
        <View style={styles.columnLeft}>
          <ShimmerText
            ref={ref1}
            width={wp(30)}
            text={name}
            numberOfLines={1}
            ellipsizeMode={'tail'}
            textStyle={[styles.outstandingTextStyle]}
            shimmerStyle={{ marginVertical: hp(0.5) }}
          />

          {lastPaidDate && (
            <ShimmerText
              ref={ref2}
              width={wp(45)}
              text={Strings.LAST_PAID_ON.replace(
                'X',
                moment(lastPaidDate).format('Do MMMM')
              )}
              textStyle={[styles.text]}
              shimmerStyle={{ marginVertical: hp(0.5) }}
            />
          )}
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <View style={styles.amountContainer}>
            {show && (
              <View style={styles.overdueContainer}>
                <Text style={styles.overdue}>{Strings.OVERDUE}</Text>
              </View>
            )}
            <ShimmerText
              ref={ref3}
              text={Strings.AMOUNT_RUPPES.replace('X', amount.toLocaleString())}
              width={wp(30)}
              textStyle={[styles.outstandingTextStyle]}
              shimmerStyle={{ marginVertical: hp(0.5) }}
            />
          </View>
          {dueDate && (
            <ShimmerText
              ref={ref4}
              width={wp(30)}
              text={Strings.FC_DUE_DATE.replace(
                'X',
                moment(dueDate).format('Do MMMM')
              )}
              textStyle={[styles.text]}
              shimmerStyle={{ marginVertical: hp(0.5) }}
            />
          )}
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
    alignItems: 'center',
    paddingHorizontal: wp(1),
    height: hp(2),
    backgroundColor: colors.frenchRaspberry.color,
    borderRadius: 4,
    marginRight: wp(1),
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // flexWrap: 'wrap',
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
    paddingHorizontal: wp('2%'),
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
