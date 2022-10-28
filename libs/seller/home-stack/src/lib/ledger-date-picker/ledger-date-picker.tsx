import { colors, fontConfig } from '@zonofi/seller-design-system';
import { getFormattedDate } from '@zonofi/seller-utilities';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface LedgerDatePickerProps {
  setOpenDateRange: (state: boolean) => void;
  dateRange: { startDate: string; endDate: string };
}

export const LedgerDatePicker: React.FC<LedgerDatePickerProps> = ({
  setOpenDateRange,
  dateRange,
}) => {
  return (
    <TouchableOpacity
      onPress={() => {
        setOpenDateRange(true);
      }}
      style={styles.container}
    >
      <Icon
        name="calendar-month"
        type="material-community"
        size={18}
        color={colors.manatee.color}
      />
      <Text style={styles.regularText}>
        {`${getFormattedDate(
          dateRange.startDate,
          'long-simple'
        )} • ${getFormattedDate(dateRange.endDate, 'long-simple')}`}
      </Text>
      <Icon
        name="pencil-outline"
        type="material-community"
        size={20}
        color={colors.manatee.color}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
    borderColor: colors.gunMetal.color,
    borderWidth: 2,
    borderRadius: 10,
    marginVertical: hvp(5),
    paddingVertical: hvp(8),
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
});

export default LedgerDatePicker;
