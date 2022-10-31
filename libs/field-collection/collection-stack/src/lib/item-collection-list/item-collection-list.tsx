import { fontConfig } from '@zonofi/zono-money-design-system';
import { colors, ShimmerText } from '@zonofi/field-collection-design-system';
import { ShimmerTextRefObject, Strings } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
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
  onPress: () => void;
}

export const ItemCollectionList: React.FC<ItemCollectionListProps> = ({
  amount,
  name,
  lastPaidDate,
  dueDate,
  onPress,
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
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.section}>
        <View style={styles.left}>
          <ShimmerText
            ref={ref1}
            width={wp(30)}
            text={_.startCase(_.camelCase(name))}
            numberOfLines={1}
            ellipsizeMode={'tail'}
            textStyle={[styles.mediumText]}
            shimmerStyle={styles.marginV}
          />
          {lastPaidDate && (
            <ShimmerText
              ref={ref2}
              width={wp(45)}
              text={Strings.LAST_PAID_ON.replace(
                'X',
                moment(lastPaidDate).format('Do MMM')
              )}
              textStyle={[styles.text]}
              shimmerStyle={styles.marginV}
            />
          )}
        </View>
        <View style={styles.right}>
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
              textStyle={[styles.boldText]}
              shimmerStyle={styles.marginV}
            />
          </View>
          {dueDate && (
            <ShimmerText
              ref={ref4}
              width={wp(30)}
              text={Strings.FC_DUE_DATE.replace(
                'X',
                moment(dueDate).format('Do MMM')
              )}
              textStyle={[styles.text]}
              shimmerStyle={styles.marginV}
            />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    paddingVertical: hp(2.2),
    paddingHorizontal: wp(4),
    borderRadius: 10,
    marginBottom: hp(1),
  },
  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  right: { alignItems: 'flex-end', width: wp(40) },
  left: {
    flexDirection: 'column',
    width: wp('47%'),
    justifyContent: 'space-between',
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
  overdue: {
    color: colors.white.color,
    fontSize: 10,
    ...fontConfig.default.circularStdRegular,
  },
  boldText: {
    ...fontConfig.default.circularStdBold,
    color: 'white',
    fontSize: 18,
  },
  mediumText: {
    ...fontConfig.default.circularStdMedium,
    color: 'white',
    fontSize: 18,
  },
  text: {
    fontSize: 14,
    ...fontConfig.default.circularStdRegular,
    color: colors.white.color,
    marginTop: hp(1),
  },
  marginV: {
    marginVertical: hp(0.5),
  },
});
