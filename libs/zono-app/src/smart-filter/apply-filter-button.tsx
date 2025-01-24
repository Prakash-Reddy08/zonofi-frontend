import {
  InputItem,
  ListInputItem,
  TreeInput,
  TreeInputItem,
  dispatch,
  getFilters,
  isInitialSort,
  updateAppliedFilters,
  updateFiltersActive,
  useAppSelector,
  getMobileFilterByScreen,
  updateMobileAppliedFiltersByScreen,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortField, Strings } from '../constants';
import _ from 'lodash';
import { GradientButton } from '../common';
import { checkIfAnyItemSelected } from './recursive-tree-helper-functions';
import { FilterCommonProps } from './interface';
import { getTotalSelectedFiltersCount, hasSelectedDateRange } from './helper';

interface ApplyFilterButtonProps {
  handleCloseModalPress: () => void;
  initialSortField?: SortField;
  hideSort?: boolean;
}

export const ApplyFilterButton: React.FC<ApplyFilterButtonProps> = ({
  handleCloseModalPress,
  initialSortField,
  hideSort,
}) => {
  const filterState = useAppSelector(getFilters);
  const sortField = filterState.sortField;

  const selectedListItemCount = React.useMemo(() => {
    const val =
      Object.values(
        (filterState.listInputItem as ListInputItem) || {}
      )?.reduce?.((acc, listItems: InputItem[]) => {
        if (listItems) {
          const selectedCount =
            listItems?.filter((listItem: InputItem) => listItem?.selected)
              .length || 0;

          acc += selectedCount;
        }
        return acc;
      }, 0) || 0;
    return val;
  }, [filterState.listInputItem]);

  const selectedSearchListItemCount = React.useMemo(() => {
    const val =
      Object.values(filterState.searchListInputItem || {})?.reduce?.(
        (acc, x) => {
          if (x?.listInputItem) {
            acc +=
              x?.listInputItem?.filter?.(
                (listItem: InputItem) => listItem?.selected
              ).length || 0;
          }
          return acc;
        },
        0
      ) || 0;
    return val;
  }, [filterState.searchListInputItem]);

  const selectedTreeItemCount = React.useMemo(() => {
    const val =
      Object.values(
        (filterState.treeInputItem as TreeInputItem) || {}
      )?.reduce?.((acc, treeInputs: TreeInput[]) => {
        if (treeInputs) {
          const selectedCount =
            checkIfAnyItemSelected(treeInputs).totalSelectedCount || 0;
          acc += selectedCount;
        }
        return acc;
      }, 0) || 0;
    return val;
  }, [filterState.treeInputItem]);

  const stringFilterCount = React.useMemo(
    () =>
      Object.values(filterState.stringInputItem || {}).filter(
        (filteralue: string) => Boolean(filteralue)
      ).length,
    [filterState.stringInputItem]
  );

  const booleanFilterCount = React.useMemo(
    () =>
      Object.values(filterState.booleanInputItem || {}).filter(
        (filterValue) => filterValue
      ).length,
    [filterState.booleanInputItem]
  );

  const sortCount = React.useMemo(
    () =>
      hideSort || isInitialSort(initialSortField as SortField, sortField)
        ? 0
        : 1,
    [sortField]
  );

  const isFiltersActive = React.useMemo(() => {
    return (
      selectedListItemCount +
        selectedSearchListItemCount +
        stringFilterCount +
        booleanFilterCount +
        selectedTreeItemCount >
        0 || !_.isEmpty(sortField?.field)
    );
  }, [
    selectedListItemCount,
    selectedSearchListItemCount,
    stringFilterCount,
    booleanFilterCount,
    sortField?.field,
    selectedTreeItemCount,
  ]);

  const filterCount = React.useMemo(() => {
    return (
      selectedListItemCount +
      selectedSearchListItemCount +
      stringFilterCount +
      booleanFilterCount +
      sortCount +
      selectedTreeItemCount
    );
  }, [
    selectedListItemCount,
    selectedSearchListItemCount,
    stringFilterCount,
    booleanFilterCount,
    sortCount,
    selectedTreeItemCount,
  ]);

  const buttonText = React.useMemo(() => {
    let temp = Strings.APPLY_FILTER;
    if (filterCount > 0) {
      temp = temp.replace(' ', ` ${filterCount} `);
    }
    if (filterCount > 1) {
      temp = `${temp}s`;
    }
    return temp;
  }, [filterCount]);

  return (
    <View style={[globalStyles.p12]}>
      <GradientButton
        onPress={() => {
          dispatch(updateAppliedFilters());
          dispatch(updateFiltersActive(true));
          handleCloseModalPress();
        }}
        text={buttonText}
        disabled={!isFiltersActive}
        gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
      />
    </View>
  );
};

interface ApplyFiltersProps extends FilterCommonProps {
  handleCloseModalPress: () => void;
}

export const ApplyFilters: React.FC<ApplyFiltersProps> = ({
  screen,
  handleCloseModalPress,
}) => {
  const { filters = {} } =
    useAppSelector(getMobileFilterByScreen(screen)) || {};
  const selectedFilterCount = getTotalSelectedFiltersCount(filters);
  const { dateRange } = filters;
  const hasValidDateRange = dateRange
    ? Boolean(hasSelectedDateRange(dateRange))
    : true;

  const buttonText = React.useMemo(() => {
    let temp = Strings.APPLY_FILTER;
    if (selectedFilterCount > 0) {
      temp = temp.replace(' ', ` ${selectedFilterCount} `);
    }
    if (selectedFilterCount > 1) {
      temp = `${temp}s`;
    }
    return temp;
  }, [selectedFilterCount]);

  return (
    <View style={[globalStyles.p12]}>
      <GradientButton
        onPress={() => {
          dispatch(updateMobileAppliedFiltersByScreen({ screen }));
          handleCloseModalPress();
        }}
        text={buttonText}
        disabled={selectedFilterCount === 0 && hasValidDateRange}
        gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
      />
    </View>
  );
};
