import React from 'react';
import { View } from 'react-native';
import { globalStyles } from '../styles';
import { ACTUAL_HEIGHT } from '../constants';
import {
  getMobileFilterByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import { FilterSideView } from './filter-side-view';
import { FilterView } from './filter-view';
import { ApplyFilterButton } from './apply-filter-button';
import { FilterHeader } from './filter-header';
import { BooleanFilter } from './boolean-filter';
import { FilterSelectionOptionProps } from './interface';
import { isEmpty } from 'lodash';
import { FilterSelectionItemOptions } from '../types';

interface FilterContainerProps extends FilterSelectionOptionProps {
  handleCloseModalPress: () => void;
}

export const FilterContainer: React.FC<FilterContainerProps> = ({
  screen,
  item,
  handleCloseModalPress,
  hideFilters,
  customAppliedFilter,
}) => {
  const { filters } = useAppSelector(getMobileFilterByScreen(screen)) || {};
  const booleanFilterFields = filters?.booleanFilter;

  const [currentPageIndex, setCurrentPageIndex] = React.useState(0);
  const onUpdateCurrentPageIndex = (index: number) => {
    setCurrentPageIndex(index);
  };

  const updateInitialPageIndex = (filters: FilterSelectionItemOptions[]) => {
    const index = filters.findIndex((filter) => filter === item);
    setCurrentPageIndex(index === -1 ? 0 : index);
  };

  return (
    <View style={[globalStyles.flexColumn, globalStyles.flex1]}>
      <FilterHeader
        screen={screen}
        handleCloseModalPress={handleCloseModalPress}
      />
      <Divider style={[globalStyles.divider]} />
      {!isEmpty(booleanFilterFields) && <BooleanFilter screen={screen} />}
      <View style={[globalStyles.flexRow, globalStyles.flex1]}>
        <FilterSideView
          screen={screen}
          updateInitialPageIndex={updateInitialPageIndex}
          onPressOption={onUpdateCurrentPageIndex}
          selectedFilter={currentPageIndex}
          hideFilters={hideFilters}
        />
        <Divider style={[{ height: ACTUAL_HEIGHT * 0.63, width: 1 }]} />
        <FilterView
          screen={screen}
          currentPageIndex={currentPageIndex}
          hideFilters={hideFilters}
        />
      </View>
      <ApplyFilterButton
        screen={screen}
        handleCloseModalPress={handleCloseModalPress}
        hideFilters={hideFilters}
        customAppliedFilter={customAppliedFilter}
      />
    </View>
  );
};
