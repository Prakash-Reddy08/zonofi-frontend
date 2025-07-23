import React, { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity } from '../../common';
import { DateRangeState } from '@zonofi/zono-money-store';
import RadioButtonUncheckedOutlinedIcon from '@mui/icons-material/RadioButtonUncheckedOutlined';
import RadioButtonCheckedOutlinedIcon from '@mui/icons-material/RadioButtonCheckedOutlined';
import { DATE_RANGE_FILTERS } from './date-range-filters';
import { CommonModal } from '../modal';
import { DateRangeSelector } from '../date-range';
import moment from 'moment';
import { useCustomDateRange } from '../../hooks';
import { DateRangeKeys } from '../../types';

interface DateFilterItemProps {
  data: DateRangeState;
  dateRangeSelection: DateRangeState | null;
  setDateRangeSelection: (val: DateRangeState | null) => void;
}

export const DateFilterItem: React.FC<DateFilterItemProps> = ({
  data,
  setDateRangeSelection,
  dateRangeSelection,
}) => {
  const { showCalender, setShowCalender, dateRangeFromUrl, handleSelect } =
    useCustomDateRange(
      dateRangeSelection as DateRangeState,
      setDateRangeSelection
    );

  const [selectedRange, setSelectedRange] = useState<DateRangeState>({
    startDate: data?.startDate,
    endDate: data?.endDate,
  });

  const displayItems = useMemo(() => {
    const items = Object.entries(DATE_RANGE_FILTERS).map(
      ([key, { startDate, endDate }]) => {
        const isStartSame = moment(startDate).isSame(
          selectedRange?.startDate,
          'day'
        );
        const isEndSame = moment(endDate).isSame(selectedRange?.endDate, 'day');

        return {
          id: key,
          value: key,
          selected: isStartSame && isEndSame,
        };
      }
    );

    const custom = {
      id: 'Custom',
      value: 'Custom',
      selected: items.every((item) => !item.selected),
    };

    items.push(custom);
    return items;
  }, [selectedRange]);

  const onPress = (id: string) => {
    if (id === 'Custom') {
      setDateRangeSelection(null);
      setShowCalender(true);
    } else {
      const { startDate, endDate } = DATE_RANGE_FILTERS[id as DateRangeKeys];
      const normalizedRange = {
        startDate: moment(startDate).startOf('day').toDate(),
        endDate: moment(endDate).endOf('day').toDate(),
      };

      setSelectedRange(normalizedRange);
      setDateRangeSelection(normalizedRange);
    }
  };

  return (
    <View>
      <View className="filter-modal__sort-group">
        <Text className="filter-modal__sort-title font-semibold">
          {'By Date'}
        </Text>

        <View className="filter-modal__sort-options">
          {displayItems.map(({ id, value, selected }) => {
            return (
              <TouchableOpacity
                key={id}
                className="filter-modal__sort-option-view"
                onPress={() => onPress(id)}
              >
                {selected ? (
                  <RadioButtonCheckedOutlinedIcon className="filter-radio-checked" />
                ) : (
                  <RadioButtonUncheckedOutlinedIcon className="filter-radio-unchecked" />
                )}
                <Text
                  className={`filter-modal__sort-option-text font-semibold ${
                    selected ? 'selected-value' : ''
                  }`}
                >
                  {value}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {showCalender && (
        <CommonModal
          title={'Date Selection'}
          leftText={'Close'}
          onClose={() => setShowCalender(false)}
          rightText={'Reset'}
          isVisible={showCalender}
          onRightAction={() => {
            setShowCalender(false);
            setDateRangeSelection(null);
          }}
          children={
            <DateRangeSelector
              dateState={[
                {
                  key: 'selection',
                  startDate: moment(
                    dateRangeSelection?.startDate ?? dateRangeFromUrl?.startDate
                  ).toDate(),
                  endDate: moment(
                    dateRangeSelection?.endDate ?? dateRangeFromUrl?.endDate
                  ).toDate(),
                },
              ]}
              onDateChange={handleSelect}
            />
          }
          showDivider
          bottomButton={'Apply'}
          onBottomAction={() => {
            setSelectedRange(dateRangeSelection as DateRangeState);
            setShowCalender(false);
          }}
        />
      )}
    </View>
  );
};
