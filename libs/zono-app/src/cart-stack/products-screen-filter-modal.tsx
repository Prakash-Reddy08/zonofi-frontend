import {
  ListFilterKeys,
  MobileSiftScreen,
  getTabsCurrentIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Ref, forwardRef, useMemo } from 'react';
import { SmartFilter } from '../smart-filter';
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

    return (
      <SmartFilter
        ref={ref}
        screen={filterScreen}
        listFilterFields={[ListFilterKeys.SchemeType]}
      />
    );
  }
);
