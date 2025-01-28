import React from 'react';
import { View } from 'react-native';
import { globalStyles } from '../styles';
import {
  ACTUAL_HEIGHT,
  SortField,
  SortFilter,
  ACTUAL_WIDTH,
} from '../constants';
import {
  BooleanInputItemOptions,
  ListInputItemOptions,
  StringInputItemOptions,
  TreeInputItemOptions,
  getFilterLoader,
  getMobileFilterByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import {
  FilterSelectionSideView,
  FilterSideView,
} from './filter-selection-side-view';
import { FilterDataView, FilterView } from './filter-view';
import PagerView from 'react-native-pager-view';
import { ApplyFilterButton, ApplyFilters } from './apply-filter-button';
import { FilterContainerHeader, FilterHeader } from './filter-container-header';
import { BooleanFilter, BooleanFilterView } from './boolean-filter-view';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { FilterSelectionOptionProps } from './interface';
import { isEmpty } from 'lodash';
import { FilterSelectionItemOptions } from '../types';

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
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const filterloader = useAppSelector(getFilterLoader);
  const pagerView = React.useRef<PagerView>();
  const [currentPageIndex, setCurrentPageIndex] = React.useState(0);
  const onUpdateCurrentPageIndex = (index: number) => {
    setCurrentPageIndex(index);
  };

  const renderShimmer = (
    count: number,
    height: number,
    width: number,
    additionalStyles = {}
  ) => (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <ShimmerView
          key={index}
          height={ACTUAL_HEIGHT * height}
          width={ACTUAL_WIDTH * width}
          visible={false}
          shimmerStyle={[
            globalStyles.borderRd6,
            globalStyles.mH12,
            globalStyles.mT20,
            additionalStyles,
          ]}
        />
      ))}
    </>
  );

  return (
    <View style={[globalStyles.flexColumn, globalStyles.flex1]}>
      <FilterContainerHeader
        handleCloseModalPress={handleCloseModalPress}
        hideSort={hideSort}
        initialSortField={initialSortField}
      />
      <Divider style={[globalStyles.divider]} />
      {booleanInputItemOptions?.length > 0 &&
        (filterloader ? (
          <View>
            {renderShimmer(1, 0.06, 0.45, globalStyles.mV23)}
            <Divider style={[globalStyles.divider]} />
          </View>
        ) : (
          <BooleanFilterView
            booleanInputItemOptions={booleanInputItemOptions}
          />
        ))}
      <View style={[globalStyles.flexRow, globalStyles.flex1]}>
        {filterloader ? (
          <View>{renderShimmer(6, 0.04, 0.35)}</View>
        ) : (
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
        )}

        <Divider style={[{ height: ACTUAL_HEIGHT * 0.63, width: 1 }]} />
        {filterloader ? (
          <View>{renderShimmer(12, 0.02, 0.45)}</View>
        ) : (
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
        )}
      </View>
      <ApplyFilterButton
        handleCloseModalPress={handleCloseModalPress}
        initialSortField={initialSortField}
        hideSort={hideSort}
      />
    </View>
  );
};

interface ContainerProps extends FilterSelectionOptionProps {
  handleCloseModalPress: () => void;
}

export const Container: React.FC<ContainerProps> = ({
  screen,
  item: filterPage,
  handleCloseModalPress,
  hideFilters,
}) => {
  const { filters } = useAppSelector(getMobileFilterByScreen(screen)) || {};
  const booleanFilterFields = filters?.booleanFilter;

  const [currentPageIndex, setCurrentPageIndex] = React.useState(0);
  const onUpdateCurrentPageIndex = (index: number) => {
    setCurrentPageIndex(index);
  };

  const updateInitialPageIndex = (filters: FilterSelectionItemOptions[]) => {
    const index = filters.findIndex((filter) => filter === filterPage);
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
        <FilterDataView
          screen={screen}
          currentPageIndex={currentPageIndex}
          hideFilters={hideFilters}
        />
      </View>
      <ApplyFilters
        screen={screen}
        handleCloseModalPress={handleCloseModalPress}
        hideFilters={hideFilters}
      />
    </View>
  );
};
