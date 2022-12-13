import { Strings } from '@zonofi/seller-utilities';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import moment from 'moment';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';

/* eslint-disable-next-line */
export interface AmountDetailsItemProps {
  amount: number;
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
  const formattedDate = moment().format(Strings.DATE_TIME_FORMAT);
  return (
    <View style={styles.container}>
      <Z_SVGS.ReceivedIcon
        //@ts-ignore
        width={wvp(193)}
        height={hvp(198)}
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
});

export default AmountDetailsItem;
