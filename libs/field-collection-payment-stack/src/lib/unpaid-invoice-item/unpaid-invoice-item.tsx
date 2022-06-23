import { fontConfig } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/helpers';
import moment from 'moment';
import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface UnpaidInvoiceItemProps {
  id: string;
  date: string;
  amount: number;
  days: number;
  invoiceNumber: string;
  enteredAmount: number;
  selectedIds: string[];
  onPress: () => void;
}

export const UnpaidInvoiceItem: React.FC<UnpaidInvoiceItemProps> = ({
  id,
  enteredAmount,
  selectedIds,
  amount,
  invoiceNumber,
  date,
  days,
  onPress,
}) => {
  return (
    <TouchableOpacity
      key={id}
      onPress={onPress}
      style={[
        styles.container,
        {
          opacity: amount > enteredAmount ? 0.5 : 1,
        },
      ]}
      disabled={amount > enteredAmount}
    >
      <View style={styles.rowCenterAlign}>
        <View
          style={[
            styles.checkbox,
            {
              backgroundColor: selectedIds.includes(id)
                ? colors.mediumAquamarine.color
                : colors.transparent.color,
            },
          ]}
        >
          <Icon
            name="check"
            type="antdesign"
            color={colors.charlestonGrey.color}
            size={15}
          />
        </View>
        <View>
          <Text style={styles.amount}>
            {Strings.AMOUNT_RUPPES.replace('X', amount.toLocaleString())}
          </Text>
          <Text style={styles.lightText}>
            {Strings.INVOICE_NUM.replace('X', invoiceNumber)}
          </Text>
        </View>
      </View>
      <View>
        <Text style={styles.lightText}>{moment(date).format('Do MMM YY')}</Text>
        <Text style={styles.lightText}>
          {Strings.DUE_DAYS.replace('X', days.toString())}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    backgroundColor: colors.charlestonGrey.color,
    marginBottom: hp(2),
    padding: hp(2.6),
    borderRadius: 10,
  },
  rowCenterAlign: { flexDirection: 'row', alignItems: 'center' },
  checkbox: {
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.davysGrey.color,
    height: hp(3.5),
    width: wp(6.5),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(5.3),
  },
  amount: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 28,
    color: colors.white.color,
  },
  lightText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
});
