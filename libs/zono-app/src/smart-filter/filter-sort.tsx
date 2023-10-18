import { Text } from 'react-native';
import { RadioButtonItem } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortDirection, SortField, SortFilter } from '../constants';
import { useCallback } from 'react';

interface FilterSortProps {
  toggleSort: (field: SortField) => void;
  sortFilters: SortFilter[];
  sortField: SortField;
}
export const FilterSort: React.FC<FilterSortProps> = ({
  toggleSort,
  sortFilters,
  sortField,
}) => {
  const isSelected = useCallback(
    (filter: SortFilter, sortdirection: SortDirection) =>
      sortField?.field === filter?.sortField &&
      sortField?.direction === sortdirection,
    [sortField.direction, sortField.field]
  );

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
            onPress={() => {
              if (isSelected(filter, SortDirection.ASCENDING)) {
                toggleSort &&
                  toggleSort({
                    field: '',
                    direction: SortDirection.ASCENDING,
                  });
              } else {
                toggleSort &&
                  toggleSort({
                    field: filter?.sortField,
                    direction: SortDirection.ASCENDING,
                  });
              }
            }}
            text={filter?.ascText}
          />
          <RadioButtonItem
            key="DESC"
            isSelected={isSelected(filter, SortDirection.DESCENDING)}
            onPress={() => {
              if (isSelected(filter, SortDirection.DESCENDING)) {
                toggleSort &&
                  toggleSort({
                    field: '',
                    direction: SortDirection.DESCENDING,
                  });
              } else {
                toggleSort &&
                  toggleSort({
                    field: filter?.sortField,
                    direction: SortDirection.DESCENDING,
                  });
              }
            }}
            text={filter?.descText}
          />
        </View>
      ))}
    </View>
  );
};
