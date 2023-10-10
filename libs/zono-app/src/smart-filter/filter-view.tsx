import { getFilters, useAppSelector } from '@zonofi/seller-rtk-store';
import { FilterString } from './filter-string';
import { FilterList } from './filter-list';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  SelectedFilterInput,
  SortField,
  SortFilter,
  Strings,
} from '../constants';
import { FilterSort } from './filter-sort';

interface FilterViewProps {
  selectedInput: SelectedFilterInput;
  toggleSort: (field: SortField) => void;
  sortFilters: SortFilter[];
  sortField: SortField;
}

export const FilterView: React.FC<FilterViewProps> = ({
  selectedInput,
  toggleSort,
  sortFilters,
  sortField,
}) => {
  const filterInputs = useAppSelector(getFilters);

  const conditions = () => {
    if (selectedInput.string) {
      return (
        <FilterString
          filterInputs={filterInputs}
          stringInputKey={selectedInput.string}
        />
      );
    } else if (selectedInput.sort) {
      return (
        <FilterSort
          sortFilters={sortFilters}
          toggleSort={toggleSort}
          sortField={sortField}
        />
      );
    } else {
      return (
        <FilterList
          listInputKey={selectedInput.list}
          filterInputs={filterInputs}
        />
      );
    }
  };

  const title = () => {
    if (selectedInput.string) {
      return selectedInput.string.toUpperCase();
    } else if (selectedInput.list) {
      return selectedInput.list.toUpperCase();
    }
  };

  return (
    <View
      style={[
        globalStyles.flexColumn,
        globalStyles.flex60Percent,
        globalStyles.pH20,
      ]}
    >
      {!selectedInput.sort && (
        <Text
          style={[
            globalStyles.poppinMedium14,
            globalStyles.mT20,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {title()}
        </Text>
      )}
      {conditions()}
    </View>
  );
};
