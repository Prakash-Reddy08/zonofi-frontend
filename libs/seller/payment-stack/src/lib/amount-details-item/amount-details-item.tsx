import { Strings } from '@zonofi/seller-utilities';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Divider } from 'react-native-paper';
import moment from 'moment';
import { SVGS } from '@zonofi/zono-money-design-system';

/* eslint-disable-next-line */
export interface AmountDetailsItemProps {
  amount: string;
  dateTime: string;
}

export const AmountDetailsItem: React.FC<AmountDetailsItemProps> = ({
  amount,
  dateTime,
}) => {
  const formattedAmount = Strings.AMOUNT_RUPPES.replace(
    'X',
    amount.toLocaleString()
  );
  const formattedDate = moment(dateTime).format(Strings.DATE_TIME_FORMAT);
  return (
    <View style={styles.container}>
      <Z_SVGS.ReceivedIcon
        //@ts-ignore
        width={193}
        height={198}
        style={styles.icon}
      />
      <Text style={styles.amount}>{formattedAmount}</Text>
      <Text style={styles.dateTime}>{formattedDate}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(1.5),
  },
  amount: {
    ...fontConfig.default.bold,
    fontSize: 42,
    color: colors.mediumAquamarine.color,
  },
  dateTime: {
    ...fontConfig.default.medium,
    fontSize: 14,
    color: colors.mediumAquamarine.color,
  },
  icon: {
    marginBottom: hp(3),
  },
});

export default AmountDetailsItem;
