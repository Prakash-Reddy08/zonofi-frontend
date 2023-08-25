import { Text } from 'react-native';
import { RadioButtonItem } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortDirection, SortFilter, Strings } from '../constants';
import { useState } from 'react';

interface FilterSortProps {
  toggleSort: (sortDirection: SortDirection) => void;
  sortDirection: SortDirection;
  setSortBy: any;
  sortFilters: SortFilter[];
}
export const FilterSort: React.FC<FilterSortProps> = ({
  sortDirection,
  toggleSort,
  setSortBy,
  sortFilters,
}) => {
  const [selectedSortField, setSelectedSortField] = useState(
    sortFilters?.[0]?.sortField ?? []
  );

  return (
    <View>
      {sortFilters.map((filter, index) => (
        <View key={index}>
          <Text
            style={[
              globalStyles.poppinMedium14,
              globalStyles.mT20,
              { color: colors['lightTheme'].grey },
            ]}
          >
            {filter.name}
          </Text>
          <RadioButtonItem
            isSelected={
              selectedSortField === filter.sortField &&
              sortDirection === SortDirection.ASCENDING
            }
            onPress={() => {
              toggleSort(SortDirection.ASCENDING);
              setSortBy(filter.sortField);
              setSelectedSortField(filter.sortField);
            }}
            text={filter.ascText}
          />
          <RadioButtonItem
            isSelected={
              selectedSortField === filter.sortField &&
              sortDirection === SortDirection.DESCENDING
            }
            onPress={() => {
              toggleSort(SortDirection.DESCENDING);
              setSortBy(filter.sortField);
              setSelectedSortField(filter.sortField);
            }}
            text={filter.descText}
          />
        </View>
      ))}
    </View>
  );
};
