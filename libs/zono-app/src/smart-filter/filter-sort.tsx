import { RadioButtonItem, Text } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortDirection, SortFilter } from '../constants';
import { useCallback } from 'react';
import {
  dispatch,
  getSortField,
  InputItem,
  SortFilterInput,
  SortFilterItem,
  SortFilterKeys,
  updateSortField,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { FilterViewTitle } from './filter-section-title';
import { FilterRadioButtonItem } from './filter-list-radio-button-item';

interface FilterSortProps {
  sortFilters: SortFilter[];
}

export const FilterSort: React.FC<FilterSortProps> = ({ sortFilters }) => {
  const sortField = useAppSelector(getSortField);
  const isSelected = useCallback(
    (filter: SortFilter, sortdirection: SortDirection) =>
      sortField?.field === filter?.sortField &&
      sortField?.direction === sortdirection,
    [sortField.direction, sortField.field]
  );

  const onPressRadioButton = (direction: SortDirection, filter: SortFilter) => {
    if (isSelected(filter, direction)) {
      dispatch(
        updateSortField({
          field: '',
          direction: direction,
        })
      );
    } else {
      dispatch(
        updateSortField({
          field: filter.sortField,
          direction: direction,
        })
      );
    }
  };

  return (
    <View>
      {sortFilters?.map((filter, index) => (
        <View
          key={index}
          style={[globalStyles.mL4, index !== 0 && globalStyles.mT8]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold12,
              globalStyles.mV16,
              index !== 0 && globalStyles.mT24,
              globalStyles.letterSpaceOneAndtwoTenth,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {filter?.name}
          </Text>
          <RadioButtonItem
            key={SortDirection.ASCENDING}
            isSelected={isSelected(filter, SortDirection.ASCENDING)}
            onPress={() => {
              onPressRadioButton(SortDirection.ASCENDING, filter);
            }}
            text={filter?.ascText}
            containerStyles={[globalStyles.mT0]}
          />
          <RadioButtonItem
            key={SortDirection.DESCENDING}
            isSelected={isSelected(filter, SortDirection.DESCENDING)}
            onPress={() => {
              onPressRadioButton(SortDirection.DESCENDING, filter);
            }}
            text={filter?.descText}
          />
        </View>
      ))}
    </View>
  );
};

interface SortFilterViewProps {
  data: Partial<SortFilterInput>;
  onItemPress: (key: 'Sort', value: Partial<SortFilterInput>) => void;
}

export const SortFilterView: React.FC<SortFilterViewProps> = ({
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
      ) as Partial<SortFilterInput>;
      onItemPress('Sort', updatedData);
    },
    [data, onItemPress]
  );

  const renderItem = useCallback(
    ({
      item: [title, { display, selected, field }],
    }: {
      item: [SortFilterKeys, SortFilterItem];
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
      data={Object.entries(data) as [SortFilterKeys, SortFilterItem][]}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
      style={[globalStyles.mR8]}
    />
  );
};
