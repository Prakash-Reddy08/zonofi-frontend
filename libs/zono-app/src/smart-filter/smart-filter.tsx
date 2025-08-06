import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, {
  forwardRef,
  Ref,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { InitializeFiltersInput, useSmartFilter } from './use-smart-filter';
import { FilterContainer } from './filter-container';
import { useFocusEffect } from '@react-navigation/native';
import { BottomSheetModalWrapper } from '../common';
import { globalStyles } from '../styles';
import { FilterCommonProps } from './interface';
import { FilterSelectionItemOptions, SmartFilterRef } from '../types';

interface SmartFilterProps extends FilterCommonProps, InitializeFiltersInput {}

export const SmartFilter = forwardRef(
  (
    {
      screen,
      hideFilters,
      customAppliedFilter,
      ...initializeFilterInput
    }: SmartFilterProps,
    ref: Ref<SmartFilterRef>,
  ) => {
    const snapPoints = React.useMemo(() => ['50%', '90%'], []);
    const modalRef = useRef<BottomSheetModal>(null);
    const handleCloseModalPress = React.useCallback(() => {
      modalRef?.current?.close();
    }, []);
    const [filterPage, setFilterPage] =
      useState<FilterSelectionItemOptions>('Sort');

    const { initializeFilters } = useSmartFilter(screen);

    useFocusEffect(
      useCallback(() => {
        initializeFilters(initializeFilterInput);
      }, [screen]),
    );

    useImperativeHandle(ref, () => ({
      openFilterModal: () => modalRef?.current?.present(),
      setFilterPage: (page: FilterSelectionItemOptions) => {
        modalRef?.current?.present();
        setFilterPage(page);
      },
    }));

    return (
      <BottomSheetModalWrapper
        ref={modalRef}
        index={1}
        snapPoints={snapPoints}
        handleIndicatorStyle={[globalStyles.bottomSheetIndicator]}
        onBackdropPress={handleCloseModalPress}
        activeOffsetY={[-100, 100]}
        enableDynamicSizing={false}
      >
        <FilterContainer
          screen={screen}
          item={filterPage}
          handleCloseModalPress={handleCloseModalPress}
          hideFilters={hideFilters}
          customAppliedFilter={customAppliedFilter}
        />
      </BottomSheetModalWrapper>
    );
  },
);
