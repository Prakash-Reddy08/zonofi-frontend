import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback } from 'react';
import { BlurBackground } from '../common/blur-background';
import { SortField, SortFilter } from '../constants';
import {
  getWorkspaceId,
  ListInputItemOptions,
  StringInputItemOptions,
  BooleanInputItemOptions,
  ArithmeticOperatorInputOptions,
  getSelectedPrincipalAccount,
  store,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useSmartFilter } from './use-smart-filter';
import { FilterContainer } from './filter-container';

interface RNSmartFilterProps {
  listInputItemOptions?: ListInputItemOptions[];
  stringInputItemOptions?: StringInputItemOptions[];
  booleanInputItemOptions?: BooleanInputItemOptions[];
  arithmeticInputItemOptions?: ArithmeticOperatorInputOptions[];
  salesPage?: boolean;
  sortFilters?: SortFilter[];
  hideSort?: boolean;
  initialSortField?: SortField;
}

export const RNSmartFilter = forwardRef(
  (
    props: RNSmartFilterProps,
    ref: React.MutableRefObject<BottomSheetModal>
  ) => {
    const {
      listInputItemOptions = [],
      booleanInputItemOptions = [],
      stringInputItemOptions = [],
      arithmeticInputItemOptions = [],
      salesPage = false,
      sortFilters = [],
      hideSort = false,
    } = props;
    // variables
    const snapPoints = React.useMemo(() => ['50%', '90%'], []);

    const handleCloseModalPress = React.useCallback(() => {
      ref.current?.close();
    }, []);

    const backdropComponent = useCallback(() => <BlurBackground />, []);

    const { initalizeAllFilterOptions } = useSmartFilter();
    const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
    const workspaceId = getWorkspaceId(store.getState());

    React.useEffect(() => {
      initalizeAllFilterOptions(
        workspaceId,
        listInputItemOptions,
        stringInputItemOptions,
        arithmeticInputItemOptions,
        booleanInputItemOptions
      );
    }, [salesPage, selectedPrincipal, workspaceId]);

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
          sortFilters={sortFilters}
          stringInputItemOptions={stringInputItemOptions}
        />
      </BottomSheetModal>
    );
  }
);
