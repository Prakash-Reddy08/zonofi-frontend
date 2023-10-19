import { Text } from 'react-native';
import { RadioButtonItem } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortDirection, SortField, SortFilter } from '../constants';
import { useCallback } from 'react';
import { dispatch, updateSortField } from '@zonofi/seller-rtk-store';

interface FilterSortProps {
  sortFilters: SortFilter[];
  sortField: SortField;
}

export const FilterSort: React.FC<FilterSortProps> = ({
  sortFilters,
  sortField,
}) => {
  const isSelected = useCallback(
    (filter: SortFilter, sortdirection: SortDirection) =>
      sortField?.field === filter?.sortField &&
      sortField?.direction === sortdirection,
    [sortField.direction, sortField.field]
  );

  const onOptionPress = (filter: SortFilter, direction: SortDirection) => {
    if (isSelected(filter, direction)) {
      dispatch(updateSortField({ field: '', direction: direction }));
    } else {
      dispatch(
        updateSortField({ field: filter?.sortField, direction: direction })
      );
    }
  };

  return (
    <View>
      {sortFilters?.map((filter, index) => (
        <View key={index}>
          <Text
            style={[
              globalStyles.poppinMedium14,
              globalStyles.mT20,
              { color: colors['lightTheme'].grey },
            ]}
          >
            {filter?.name}
          </Text>
          <RadioButtonItem
            key="ASC"
            isSelected={isSelected(filter, SortDirection.ASCENDING)}
            onPress={() => onOptionPress(filter, SortDirection.ASCENDING)}
            text={filter?.ascText}
          />
          <RadioButtonItem
            key="DESC"
            isSelected={isSelected(filter, SortDirection.DESCENDING)}
            onPress={() => onOptionPress(filter, SortDirection.DESCENDING)}
            text={filter?.descText}
          />
        </View>
      ))}
    </View>
  );
};
