import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback } from 'react';
import { InitialSortValues, SortField, SortFilter } from '../constants';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  BooleanInputItemOptions,
  ArithmeticOperatorInputOptions,
} from '@zonofi/seller-rtk-store';
import { useSmartFilter } from './use-smart-filter';
import { FilterContainer } from './filter-container';
import { useFocusEffect } from '@react-navigation/native';
import { BottomSheetModalWrapper } from '../common';

interface RNSmartFilterProps {
  listInputItemOptions?: ListInputItemOptions[];
  stringInputItemOptions?: StringInputItemOptions[];
  booleanInputItemOptions?: BooleanInputItemOptions[];
  arithmeticInputItemOptions?: ArithmeticOperatorInputOptions[];
  sortFilters?: SortFilter[];
  initialSortField?: SortField;
}

export const RNSmartFilter = forwardRef(
  (
    props: RNSmartFilterProps,
    ref: React.MutableRefObject<BottomSheetModal>
  ) => {
    const {
      listInputItemOptions,
      booleanInputItemOptions,
      stringInputItemOptions,
      arithmeticInputItemOptions,
      sortFilters = [],
      initialSortField = InitialSortValues.defaultInitialSort,
    } = props;

    const hideSort = sortFilters?.length === 0;

    // variables
    const snapPoints = React.useMemo(() => ['50%', '90%'], []);

    const handleCloseModalPress = React.useCallback(() => {
      ref.current?.close();
    }, []);

    const { initalizeAllFilterOptions } = useSmartFilter();

    useFocusEffect(
      useCallback(() => {
        initalizeAllFilterOptions(
          listInputItemOptions,
          stringInputItemOptions,
          arithmeticInputItemOptions,
          booleanInputItemOptions,
          initialSortField
        );
      }, [])
    );

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={1}
        snapPoints={snapPoints}
        activeOffsetY={[-100, 100]}
      >
        <FilterContainer
          handleCloseModalPress={handleCloseModalPress}
          hideSort={hideSort}
          listInputItemOptions={listInputItemOptions}
          stringInputItemOptions={stringInputItemOptions}
          booleanInputItemOptions={booleanInputItemOptions}
          sortFilters={sortFilters}
          initialSortField={initialSortField}
        />
      </BottomSheetModalWrapper>
    );
  }
);
