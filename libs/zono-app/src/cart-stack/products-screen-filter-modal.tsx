import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  getTabsCurrentIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

import { Ref, forwardRef } from 'react';
import { RNSmartFilter } from '../smart-filter';
import { SortFilters } from '../constants';

interface ProductsScreenFilterModalProps {}

export const ProductsScreenFilterModal = forwardRef(
  (props: ProductsScreenFilterModalProps, ref: Ref<BottomSheetModal>) => {
    const currentIndex = useAppSelector(getTabsCurrentIndex);

    return (
      <RNSmartFilter
        ref={ref}
        stringInputItemOptions={[StringInputItemOptions.skuCode]}
        listInputItemOptions={
          currentIndex === 1
            ? [
                ListInputItemOptions.divisions,
                ListInputItemOptions.cfaInventory,
                ListInputItemOptions.schemeType,
              ]
            : [
                ListInputItemOptions.divisions,
                ListInputItemOptions.collections,
                ListInputItemOptions.cfa,
                ListInputItemOptions.schemeType,
              ]
        }
        sortFilters={
          currentIndex === 1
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
