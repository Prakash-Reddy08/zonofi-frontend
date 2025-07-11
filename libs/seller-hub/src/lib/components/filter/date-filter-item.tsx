import React, { useCallback, useMemo } from 'react';
import { View, Text, TouchableOpacity } from '../../common';
import {
  DateRangeItem,
  DateRangeKeys,
  FilterRoute,
} from '@zonofi/zono-money-store';
import RadioButtonUncheckedOutlinedIcon from '@mui/icons-material/RadioButtonUncheckedOutlined';
import RadioButtonCheckedOutlinedIcon from '@mui/icons-material/RadioButtonCheckedOutlined';
import { DATE_RANGE_FILTERS } from './date-range-filters';
import { getTextFromRange } from '../../helper';
import { CommonModal } from '../modal';
import { useDateRange } from '../../hooks';
import { DateRangeSelector } from '../date-range';
import moment from 'moment';

interface DateFilterItemProps {
  data: DateRangeItem;
  onItemPress: (id: string, dates?: DateRangeItem) => void;
}

export const DateFilterItem: React.FC<DateFilterItemProps> = ({
  data,
  onItemPress,
}) => {
  const {
    showCalender,
    setShowCalender,
    dateRangeSelection,
    handleSelect,
    applyNewDateRange,
    resetAndClose,
  } = useDateRange(FilterRoute.Order);

  const displayItems = useMemo(() => {
    const items = Object.entries(DATE_RANGE_FILTERS).map(
      ([key, { startDate, endDate }]) => ({
        id: key,
        value: key,
        selected: startDate === data?.startDate && endDate === data?.endDate,
      })
    );
    const custom = {
      id: 'Custom',
      value: 'Custom',
      selected: items.every((item) => !item.selected),
    };
    items.push(custom);
    return items;
  }, [data?.startDate, data?.endDate]);

  const onPress = useCallback(
    (id: string) => {
      if (id === 'Custom') {
        setShowCalender(true);
      } else {
        const { startDate, endDate } = DATE_RANGE_FILTERS[id as DateRangeKeys];
        onItemPress?.(getTextFromRange({ startDate, endDate }), {
          startDate,
          endDate,
        });
      }
    },
    [onItemPress]
  );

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
                onPress={() => onPress?.(id)}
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
          onLeftAction={() => setShowCalender(false)}
          rightText={'Reset'}
          isVisible={showCalender}
          onRightAction={resetAndClose}
          children={
            <DateRangeSelector
              dateState={[
                {
                  key: 'selection',
                  startDate: moment(dateRangeSelection.startDate).toDate(),
                  endDate: moment(dateRangeSelection.endDate).toDate(),
                },
              ]}
              onDateChange={handleSelect}
            />
          }
          showDivider
          bottomButton={'Apply'}
          onBottomAction={() => {
            applyNewDateRange(dateRangeSelection);
            // onItemPress?.('Custom');
          }}
        />
      )}
    </View>
  );
};
