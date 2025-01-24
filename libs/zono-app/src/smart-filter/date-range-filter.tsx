import { DateRangeFilterItem, InputItem } from '@zonofi/seller-rtk-store';
import React, { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { globalStyles } from '../styles';
import { FilterViewTitle } from './filter-section-title';
import { FilterRadioButtonItem } from './filter-list-radio-button-item';
import { DATE_RANGE_FILTER_STATES, DateRangeKeys } from '../constants';
import { areDatesEqual } from '@zonofi/common';

interface DateRangeFilterProps {
  data: DateRangeFilterItem;
  onItemPress: (key: 'Date Range', value: DateRangeFilterItem) => void;
}

export const DateRangeFilter: React.FC<DateRangeFilterProps> = ({
  data,
  onItemPress,
}) => {
  const displayItems: InputItem[] = useMemo(() => {
    const items: InputItem[] = Object.entries(DATE_RANGE_FILTER_STATES).map(
      ([key, { startDate, endDate }]) => ({
        id: key,
        value: key,
        selected:
          areDatesEqual(startDate, data.startDate) &&
          areDatesEqual(endDate, data.endDate),
      })
    );
    const custom = {
      id: 'Custom',
      value: 'Custom',
      selected: items.every(({ selected }) => !selected),
    };
    items.push(custom);
    return items;
  }, [data.endDate, data.startDate]);

  const onPress = useCallback(
    (id: string) => {
      const updatedData = { ...data };

      if (id === 'Custom') {
        //
      } else {
        const { startDate, endDate } =
          DATE_RANGE_FILTER_STATES[id as DateRangeKeys];
        updatedData.startDate = startDate;
        updatedData.endDate = endDate;
      }
      onItemPress('Date Range', updatedData);
    },
    [data, onItemPress]
  );

  return (
    <View style={[globalStyles.mV8]}>
      <FilterViewTitle title={'By Date'} />
      {displayItems.map((item, index) => (
        <FilterRadioButtonItem key={index} item={item} onPress={onPress} />
      ))}
    </View>
  );
};
