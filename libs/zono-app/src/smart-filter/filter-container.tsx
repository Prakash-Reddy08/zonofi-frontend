import { View } from 'react-native';
import { globalStyles } from '../styles';
import { ACTUAL_HEIGHT, SortField, SortFilter } from '../constants';
import {
  BooleanInputItemOptions,
  ListInputItemOptions,
  StringInputItemOptions,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import { FilterSelectionSideView } from './filter-selection-side-view';
import { FilterView } from './filter-view';
import React from 'react';
import PagerView from 'react-native-pager-view';
import { ApplyFilterButton } from './apply-filter-button';
import { FilterContainerHeader } from './filter-container-header';
import { BooleanFilterView } from './boolean-filter-view';

interface FilterContainerProps {
  handleCloseModalPress: () => void;
  hideSort: boolean;
  listInputItemOptions: ListInputItemOptions[];
  searchListInputItemOptions: ListInputItemOptions[];
  stringInputItemOptions: StringInputItemOptions[];
  booleanInputItemOptions: BooleanInputItemOptions[];
  sortFilters: SortFilter[];
  initialSortField?: SortField;
  onSearch?: (searchKey: string) => void;
  treeInputItemOptions?: TreeInputItemOptions[];
}
export const FilterContainer: React.FC<FilterContainerProps> = ({
  handleCloseModalPress,
  hideSort,
  listInputItemOptions,
  searchListInputItemOptions,
  stringInputItemOptions,
  booleanInputItemOptions,
  sortFilters,
  initialSortField,
  onSearch,
  treeInputItemOptions,
}) => {
  const pagerView = React.useRef<PagerView>();
  const [currentPageIndex, setCurrentPageIndex] = React.useState(0);
  const onUpdateCurrentPageIndex = (index: number) => {
    setCurrentPageIndex(index);
  };

  return (
    <View style={[globalStyles.flexColumn, globalStyles.flex1]}>
      <FilterContainerHeader
        handleCloseModalPress={handleCloseModalPress}
        hideSort={hideSort}
        initialSortField={initialSortField}
      />
      <Divider style={[globalStyles.divider]} />
      {booleanInputItemOptions?.length > 0 && (
        <BooleanFilterView booleanInputItemOptions={booleanInputItemOptions} />
      )}
      <View style={[globalStyles.flexRow, globalStyles.flex1]}>
        <FilterSelectionSideView
          listInputItemOptions={listInputItemOptions}
          treeInputItemOptions={treeInputItemOptions}
          searchListInputItemOptions={searchListInputItemOptions}
          stringInputItemOptions={stringInputItemOptions}
          hideSort={hideSort}
          onPressOption={(index) => {
            onUpdateCurrentPageIndex(index);
            pagerView?.current?.setPage(index);
          }}
        />
        <Divider style={[{ height: ACTUAL_HEIGHT * 0.63, width: 1 }]} />
        <FilterView
          ref={pagerView}
          listInputItemOptions={listInputItemOptions}
          treeInputItemOptions={treeInputItemOptions}
          searchListInputItemOptions={searchListInputItemOptions}
          stringInputItemOptions={stringInputItemOptions}
          sortFilters={sortFilters}
          onSearch={onSearch}
          currentPageIndex={currentPageIndex}
        />
      </View>
      <ApplyFilterButton
        handleCloseModalPress={handleCloseModalPress}
        initialSortField={initialSortField}
        hideSort={hideSort}
      />
    </View>
  );
};
