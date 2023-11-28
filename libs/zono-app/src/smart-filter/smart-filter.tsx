import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback } from 'react';
import { BlurBackground } from '../common/blur-background';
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

    const backdropComponent = useCallback(() => <BlurBackground />, []);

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
      //@ts-ignore
      <BottomSheetModal
        ref={ref}
        index={1}
        snapPoints={snapPoints}
        backdropComponent={backdropComponent}
        activeOffsetY={[-100, 100]}
      >
        <FilterContainer
          handleCloseModalPress={handleCloseModalPress}
          hideSort={hideSort}
          listInputItemOptions={listInputItemOptions}
          stringInputItemOptions={stringInputItemOptions}
          sortFilters={sortFilters}
          initialSortField={initialSortField}
        />
      </BottomSheetModal>
    );
  }
);
