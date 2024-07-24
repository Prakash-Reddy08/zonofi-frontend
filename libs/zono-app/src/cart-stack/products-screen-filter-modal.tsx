import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  getIsDistributorFlow,
  getTabsCurrentIndex,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';

import { Ref, forwardRef } from 'react';
import { RNSmartFilter } from '../smart-filter';
import { SortFilters, ZONOAPPROUTES } from '../constants';
import { InviteUserType } from '../types';

interface ProductsScreenFilterModalProps {}

export const ProductsScreenFilterModal = forwardRef(
  (props: ProductsScreenFilterModalProps, ref: Ref<BottomSheetModal>) => {
    const currentTabConfig = useAppSelector(getTabsCurrentIndex);

    const currentTabIndex = currentTabConfig[ZONOAPPROUTES.PRODUCTS_SCREEN];

    const isCfa =
      useAppSelector(useGetLoggedInUserType) === InviteUserType.CFA_LOWER;

    const isDistributorFlow = useAppSelector(getIsDistributorFlow);

    return (
      <RNSmartFilter
        ref={ref}
        stringInputItemOptions={[StringInputItemOptions.skuCode]}
        listInputItemOptions={
          currentTabIndex === 1
            ? [
                ListInputItemOptions.divisions,
                ListInputItemOptions.cfaInventory,
                ListInputItemOptions.schemeType,
              ]
            : isCfa && isDistributorFlow
            ? [
                ListInputItemOptions.divisions,
                ListInputItemOptions.cfaInventory,
                ListInputItemOptions.stockLevel,
              ]
            : [
                ListInputItemOptions.divisions,
                ListInputItemOptions.collections,
                ListInputItemOptions.cfa,
                ListInputItemOptions.schemeType,
              ]
        }
        sortFilters={
          currentTabIndex === 1
            ? [
                SortFilters.ptsSchemesFilter,
                SortFilters.discountSchemesFilter,
                SortFilters.freeQtySchemesFilter,
              ]
            : [SortFilters.ptsProductsFilter]
        }
      />
    );
  }
);
