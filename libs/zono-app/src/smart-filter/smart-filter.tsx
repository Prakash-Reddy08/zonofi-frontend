import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef, Ref, useCallback, useEffect } from 'react';
import { InitialSortValues, SortField, SortFilter } from '../constants';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  BooleanInputItemOptions,
  ArithmeticOperatorInputOptions,
  TreeInputItemOptions,
  BooleanFilterKeys,
} from '@zonofi/seller-rtk-store';
import { useFilter, useSmartFilter } from './use-smart-filter';
import { Container, FilterContainer } from './filter-container';
import { useFocusEffect } from '@react-navigation/native';
import { BottomSheetModalWrapper } from '../common';
import { globalStyles } from '../styles';
import { FilterCommonProps } from './interface';

interface RNSmartFilterProps {
  listInputItemOptions?: ListInputItemOptions[];
  searchListInputItemOptions?: ListInputItemOptions[];
  stringInputItemOptions?: StringInputItemOptions[];
  booleanInputItemOptions?: BooleanInputItemOptions[];
  arithmeticInputItemOptions?: ArithmeticOperatorInputOptions[];
  sortFilters?: SortFilter[];
  initialSortField?: SortField;
  onSearch?: (searchKey: string) => void;
  treeInputItemOptions?: TreeInputItemOptions[];
}

export const RNSmartFilter = forwardRef(
  (props: RNSmartFilterProps, ref: Ref<BottomSheetModal>) => {
    const {
      listInputItemOptions,
      searchListInputItemOptions,
      booleanInputItemOptions,
      stringInputItemOptions,
      arithmeticInputItemOptions,
      sortFilters = [],
      initialSortField = InitialSortValues.defaultInitialSort,
      onSearch,
      treeInputItemOptions,
    } = props;

    const hideSort = sortFilters?.length === 0;

    // variables
    const snapPoints = React.useMemo(() => ['50%', '90%'], []);

    const handleCloseModalPress = React.useCallback(() => {
      ref?.current?.close();
    }, []);

    const { initalizeAllFilterOptions } = useSmartFilter();

    useFocusEffect(
      useCallback(() => {
        initalizeAllFilterOptions(
          listInputItemOptions,
          searchListInputItemOptions,
          stringInputItemOptions,
          arithmeticInputItemOptions,
          booleanInputItemOptions,
          initialSortField,
          treeInputItemOptions
        );
      }, [])
    );

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={1}
        snapPoints={snapPoints}
        handleIndicatorStyle={[globalStyles.bottomSheetIndicator]}
        onBackdropPress={() => ref?.current?.close()}
        activeOffsetY={[-100, 100]}
      >
        <FilterContainer
          handleCloseModalPress={handleCloseModalPress}
          hideSort={hideSort}
          listInputItemOptions={listInputItemOptions}
          searchListInputItemOptions={searchListInputItemOptions}
          stringInputItemOptions={stringInputItemOptions}
          booleanInputItemOptions={booleanInputItemOptions}
          treeInputItemOptions={treeInputItemOptions}
          sortFilters={sortFilters}
          initialSortField={initialSortField}
          onSearch={onSearch}
        />
      </BottomSheetModalWrapper>
    );
  }
);

interface SmartFilterProps extends FilterCommonProps {
  booleanFilterFields?: BooleanFilterKeys[];
  initialSortField?: SortField;
}

export const SmartFilter = forwardRef(
  (
    {
      screen,
      initialSortField = InitialSortValues.defaultInitialSort,
      booleanFilterFields = [],
    }: SmartFilterProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const snapPoints = React.useMemo(() => ['50%', '90%'], []);
    const handleCloseModalPress = React.useCallback(() => {
      ref?.current?.close();
    }, []);

    const { initializeFilters } = useFilter(screen);

    useEffect(() => {
      initializeFilters({ booleanFilterFields });
    }, [booleanFilterFields, initializeFilters, screen]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={1}
        snapPoints={snapPoints}
        handleIndicatorStyle={[globalStyles.bottomSheetIndicator]}
        onBackdropPress={() => ref?.current?.close()}
        activeOffsetY={[-100, 100]}
      >
        <Container
          screen={screen}
          handleCloseModalPress={handleCloseModalPress}
          initialSortField={initialSortField}
        />
      </BottomSheetModalWrapper>
    );
  }
);
