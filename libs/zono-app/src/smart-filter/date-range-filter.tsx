import { DateRangeFilterItem, InputItem } from '@zonofi/seller-rtk-store';
import React, { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { globalStyles } from '../styles';
import { FilterViewTitle } from './filter-section-title';
import { FilterRadioButtonItem } from './filter-list-radio-button-item';
import { DATE_RANGE_FILTER_STATES, DateRangeKeys } from '../constants';
import { areDatesEqual } from '@zonofi/common';
import { DatePickerModal } from '../common';

interface DateRangeFilterProps {
  data: DateRangeFilterItem;
  onItemPress: (key: 'Date Range', value: DateRangeFilterItem) => void;
}

export const DateRangeFilter: React.FC<DateRangeFilterProps> = ({
  data,
  onItemPress,
}) => {
  const [isCustom, setIsCustom] = React.useState<boolean>(false);
  const [isModalVisible, setIsModalVisible] = React.useState<boolean>(false);
  const displayItems: InputItem[] = useMemo(() => {
    const items: InputItem[] = Object.entries(DATE_RANGE_FILTER_STATES).map(
      ([key, { startDate, endDate }]) => ({
        id: key,
        value: key,
        selected:
          !isCustom &&
          areDatesEqual(startDate, data?.startDate) &&
          areDatesEqual(endDate, data?.endDate),
      })
    );
    const custom = {
      id: 'Custom',
      value: 'Custom',
      selected: isCustom,
    };
    items.push(custom);
    return items;
  }, [data.endDate, data.startDate, isCustom]);

  const onPress = useCallback(
    (id: string) => {
      const updatedData = { ...data };

      if (id === 'Custom') {
        setIsCustom(true);
        setIsModalVisible(true);
      } else {
        const { startDate, endDate } =
          DATE_RANGE_FILTER_STATES[id as DateRangeKeys];
        updatedData.startDate = startDate;
        updatedData.endDate = endDate;
        setIsCustom(false);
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
      <DatePickerModal
        startDate={data?.startDate}
        endDate={data?.endDate}
        locale="en"
        visible={isModalVisible}
        mode="range"
        onConfirm={(dateRange) => {
          const updatedData = { ...data };
          updatedData.startDate = dateRange.startDate as Date;
          updatedData.endDate = dateRange.endDate as Date;
          onItemPress('Date Range', updatedData);
          setIsModalVisible(false);
        }}
        onDismiss={() => {
          setIsModalVisible(false);
        }}
      />
    </View>
  );
};
