import {
  InputItem,
  ListInputItem,
  TreeInput,
  dispatch,
  getFilters,
  isInitialSort,
  updateAppliedFilters,
  updateFiltersActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortField, Strings } from '../constants';
import _ from 'lodash';
import { GradientButton } from '../common';
import { checkIfAnyItemSelected } from './recursive-tree-helper-functions';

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
  const treeInputItem = filterState.treeInputItem;
  const { totalSelectedCount: routesSelectedCount } = checkIfAnyItemSelected(
    treeInputItem?.Routes as TreeInput[]
  );
  const { totalSelectedCount: segmentsSelectedCount } = checkIfAnyItemSelected(
    treeInputItem?.Segments as TreeInput[]
  );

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
    () => (hideSort || isInitialSort(initialSortField, sortField) ? 0 : 1),
    [sortField]
  );

  const isFiltersActive = React.useMemo(() => {
    return (
      selectedListItemCount +
        selectedSearchListItemCount +
        stringFilterCount +
        booleanFilterCount +
        routesSelectedCount +
        segmentsSelectedCount >
        0 || !_.isEmpty(sortField?.field)
    );
  }, [
    selectedListItemCount,
    selectedSearchListItemCount,
    stringFilterCount,
    booleanFilterCount,
    sortField?.field,
    routesSelectedCount,
    segmentsSelectedCount,
  ]);

  const filterCount = React.useMemo(() => {
    return (
      selectedListItemCount +
      selectedSearchListItemCount +
      stringFilterCount +
      booleanFilterCount +
      sortCount +
      routesSelectedCount +
      segmentsSelectedCount
    );
  }, [
    selectedListItemCount,
    selectedSearchListItemCount,
    stringFilterCount,
    booleanFilterCount,
    sortCount,
    routesSelectedCount,
    segmentsSelectedCount,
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
