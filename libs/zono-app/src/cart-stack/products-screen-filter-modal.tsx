import {
  ListFilterKeys,
  MobileSiftScreen,
  getTabsCurrentIndex,
  useAppSelector,
  getMobileAppliedFilterByScreen,
  TreeFilterKeys,
} from '@zonofi/seller-rtk-store';
import { Ref, forwardRef, useMemo } from 'react';
import { hasAppliedFilters, SmartFilter } from '../smart-filter';
import { ZONOAPPROUTES } from '../constants';
import { SmartFilterRef } from '../types';

interface ProductsScreenFilterModalProps {}

export const ProductsScreenFilterModal = forwardRef(
  (props: ProductsScreenFilterModalProps, ref: Ref<SmartFilterRef>) => {
    const currentTabConfig = useAppSelector(getTabsCurrentIndex);

    const currentTabIndex = currentTabConfig[ZONOAPPROUTES.PRODUCTS_SCREEN];

    const filterScreen = useMemo(
      () =>
        currentTabIndex === 1
          ? MobileSiftScreen.SCHEMES
          : MobileSiftScreen.PRODUCTS,
      [currentTabIndex]
    );

    const appliedFilters = useAppSelector(
      getMobileAppliedFilterByScreen(filterScreen)
    );

    const isFilterApplied = hasAppliedFilters(filterScreen, appliedFilters, [
      ListFilterKeys.SchemeStatus,
      TreeFilterKeys.ProductStatus,
    ]);

    return (
      <SmartFilter
        ref={ref}
        screen={filterScreen}
        listFilterFields={
          filterScreen === MobileSiftScreen.SCHEMES
            ? [ListFilterKeys.SchemeType]
            : [ListFilterKeys.SchemeType, ListFilterKeys.Status]
        }
        hideFilters={
          isFilterApplied
            ? [TreeFilterKeys.ProductStatus]
            : [ListFilterKeys.SchemeStatus, TreeFilterKeys.ProductStatus]
        }
      />
    );
  }
);
