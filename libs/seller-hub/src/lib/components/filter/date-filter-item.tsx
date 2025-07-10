import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity } from '../../common';
import { DateRangeItem, SortDirection } from '@zonofi/zono-money-store';
import RadioButtonUncheckedOutlinedIcon from '@mui/icons-material/RadioButtonUncheckedOutlined';
import RadioButtonCheckedOutlinedIcon from '@mui/icons-material/RadioButtonCheckedOutlined';
import { DATE_RANGE_FILTERS } from './date-range-filters';

interface DateFilterItemProps {
  date: DateRangeItem;
  onDatePress: (id: string, direction: SortDirection) => void;
}

export const DateFilterItem: React.FC<DateFilterItemProps> = ({
  date,
  onDatePress,
}) => {
  const displayItems = useMemo(() => {
    const items = Object.entries(DATE_RANGE_FILTERS).map(
      ([key, { startDate, endDate }]) => ({
        id: key,
        value: key,
        selected: false,
      })
    );
    const custom = {
      id: 'Custom',
      value: 'Custom',
      selected: items.every((item) => !item.selected),
    };
    items.push(custom);
    return items;
  }, []);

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
                onPress={() => {}}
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
    </View>
  );
};
