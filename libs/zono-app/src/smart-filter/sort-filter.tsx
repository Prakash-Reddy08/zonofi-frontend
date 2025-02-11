import { View } from 'react-native';
import { globalStyles } from '../styles';
import { useCallback } from 'react';
import {
  InputItem,
  SortFilterInput,
  SortFilterItem,
  SortDirection,
} from '@zonofi/seller-rtk-store';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { FilterViewTitle } from './filter-section-title';
import { FilterRadioButtonItem } from './filter-radio-button-item';

interface SortFilterProps {
  data: SortFilterInput;
  onItemPress: (key: 'Sort', value: SortFilterInput) => void;
}

export const SortFilter: React.FC<SortFilterProps> = ({
  data,
  onItemPress,
}) => {
  const onPress = useCallback(
    (field: string, selectedId: string) => {
      const direction = selectedId as SortDirection;
      const updatedData = Object.fromEntries(
        Object.entries(data).map(([key, value]) => {
          if (value.field === field) {
            if (value.selected === direction) {
              return [key, { ...value, selected: false }];
            } else {
              return [key, { ...value, selected: direction }];
            }
          } else {
            return [key, { ...value, selected: false }];
          }
        })
      ) as SortFilterInput;
      onItemPress('Sort', updatedData);
    },
    [data, onItemPress]
  );

  const renderItem = useCallback(
    ({
      item: [title, { display, selected, field }],
    }: {
      item: [string, SortFilterItem];
    }) => {
      const displayItems: InputItem[] = Object.entries(display).map(
        ([key, value]) => ({
          id: key,
          value: value,
          selected: selected === key,
        })
      );
      return (
        <View style={[globalStyles.mV8]}>
          <FilterViewTitle title={title} />
          {displayItems.map((item, index) => (
            <FilterRadioButtonItem
              key={index}
              item={item}
              onPress={(id: string) => onPress(field, id)}
            />
          ))}
        </View>
      );
    },
    [onPress]
  );

  return (
    <BottomSheetFlatList
      data={Object.entries(data)}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
      style={[globalStyles.mR8]}
    />
  );
};
