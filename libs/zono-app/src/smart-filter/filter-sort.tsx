import { Text } from 'react-native';
import { RadioButtonItem } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortDirection, SortField, SortFilter } from '../constants';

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
            isSelected={
              sortField?.field === filter?.sortField &&
              sortField?.direction === SortDirection.ASCENDING
            }
            onPress={() => {
              toggleSort && toggleSort({
                field: filter?.sortField,
                direction: SortDirection.ASCENDING,
              });
            }}
            text={filter?.ascText}
          />
          <RadioButtonItem
            isSelected={
              sortField?.field === filter?.sortField &&
              sortField?.direction === SortDirection.DESCENDING
            }
            onPress={() => {
              toggleSort && toggleSort({
                field: filter?.sortField,
                direction: SortDirection.DESCENDING,
              });
            }}
            text={filter?.descText}
          />
        </View>
      ))}
    </View>
  );
};
