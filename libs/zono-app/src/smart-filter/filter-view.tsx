import { getFilters, useAppSelector } from '@zonofi/seller-rtk-store';
import { FilterString } from './filter-string';
import { FilterList } from './filter-list';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  SelectedFilterInput,
  SortDirection,
  SortFilter,
  Strings,
} from '../constants';
import { FilterSort } from './filter-sort';

interface FilterViewProps {
  selectedInput: SelectedFilterInput;
  toggleSort: (sortDirection: SortDirection) => void;
  sortDirection: SortDirection;
  setSortBy: any;
  sortFilters: SortFilter[];
}

export const FilterView: React.FC<FilterViewProps> = ({
  selectedInput,
  sortDirection,
  toggleSort,
  setSortBy,
  sortFilters,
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
          sortDirection={sortDirection}
          setSortBy={setSortBy}
          toggleSort={toggleSort}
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
    } else if (selectedInput.sort) {
      return Strings.SORT.toUpperCase();
    } else {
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
      <Text
        style={[
          globalStyles.poppinMedium14,
          globalStyles.mT20,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {title()}
      </Text>
      {conditions()}
    </View>
  );
};
