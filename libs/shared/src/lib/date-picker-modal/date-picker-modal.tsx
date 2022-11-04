import { Button, colors } from '@zonofi/seller-design-system';
import { fontConfig } from '@zonofi/seller-design-system';
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { DatePickerModalData } from '../date-picker-modal-data/date-picker-modal-data';
import { DatePickerModal as RNDatePickerModal } from 'react-native-paper-dates';
import { getSelectedDates, useAppSelector } from '@zonofi/seller-utilities';
import { useDispatch } from 'react-redux';
import {
  FilterType,
  getDateFilters,
  SelectedDateFilterType,
  updateDateFilter,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface DatePickerModalProps {
  closeModal: () => void;
  currentSegment: SelectedDateFilterType;
}

export const DatePickerModal: React.FC<DatePickerModalProps> = ({
  closeModal,
  currentSegment,
}) => {
  const dateFilterOptions = [
    FilterType.TODAY,
    FilterType.YESTERDAY,
    FilterType.THIS_MONTH,
    FilterType.THIS_QUARTER,
    FilterType.THIS_FINANCIAL_YEAR,
    FilterType.SELECT_DATE_RANGE,
  ];

  const [dateSelection, setDateSelection] = useState({
    startDate: new Date(),
    endDate: new Date(),
  });

  const [openDateRange, setOpenDateRange] = useState(false);

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [openDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateSelection({
        startDate: startDate,
        endDate: endDate,
      });
    },
    [setOpenDateRange, setDateSelection]
  );

  const selectedDateFilter =
    useAppSelector(getDateFilters)[currentSegment].type;

  const [selectedOption, setSelectedOption] = useState(
    dateFilterOptions.findIndex((x) => x === selectedDateFilter)
  );
  const dispatch = useDispatch();
  const applyFilter = () => {
    if (dateFilterOptions[selectedOption] === FilterType.SELECT_DATE_RANGE) {
      const dates = getSelectedDates(
        FilterType.SELECT_DATE_RANGE,
        dateSelection.startDate,
        dateSelection.endDate
      );
      dispatch(
        updateDateFilter({
          segment: currentSegment,
          type: FilterType.SELECT_DATE_RANGE,
          startDate: dates.startDate,
          endDate: dates.endDate,
        })
      );
    } else {
      const dates = getSelectedDates(dateFilterOptions[selectedOption]);
      dispatch(
        updateDateFilter({
          segment: currentSegment,
          type: dateFilterOptions[selectedOption],
          startDate: dates.startDate,
          endDate: dates.endDate,
        })
      );
    }
    closeModal();
  };

  return (
    <View style={styles.container}>
      {dateFilterOptions.map((item, index) => {
        return (
          <DatePickerModalData
            key={index}
            text={item}
            displayArrow={item === FilterType.SELECT_DATE_RANGE}
            selected={index === selectedOption}
            onPress={() => {
              setSelectedOption(index);
              if (item === FilterType.SELECT_DATE_RANGE) {
                setOpenDateRange(true);
              }
            }}
          />
        );
      })}
      <Button
        variant="gradient"
        text="Apply Date Filter"
        onPress={applyFilter}
        outerStyle={{ marginHorizontal: wp(5), marginBottom: hp(2) }}
      />
      <RNDatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={dateSelection.startDate}
        endDate={dateSelection.endDate}
        onConfirm={onConfirm}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  subContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp(8),
    marginVertical: hp(3),
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
  downArrow: { alignItems: 'flex-end', width: wp(56) },
  iconContainer: {
    borderStyle: 'solid',
    borderColor: colors.darkGunmetal.primary,
    borderWidth: 1,
    backgroundColor: colors.chineseBlack.color,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
