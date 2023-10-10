import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  getTabsCurrentIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

import { Ref, forwardRef } from 'react';
import { RNSmartFilter } from '../smart-filter';
import {
  SortField,
  discountSchemesFilter,
  freeQtySchemesFilter,
  ptsProductsFilter,
  ptsSchemesFilter,
} from '../constants';

interface ProductsScreenFilterModalProps {
  toggleSort: (sortField: SortField) => void;
}
export const ProductsScreenFilterModal = forwardRef(
  (props: ProductsScreenFilterModalProps, ref: Ref<BottomSheetModal>) => {
    const currentIndex = useAppSelector(getTabsCurrentIndex);
    const { toggleSort } = props;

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
                ListInputItemOptions.status,
                ListInputItemOptions.divisions,
                ListInputItemOptions.collections,
                ListInputItemOptions.cfaInventory,
                ListInputItemOptions.stockLevel,
                ListInputItemOptions.cfa,
                ListInputItemOptions.schemeType,
              ]
        }
        sortFilters={
          currentIndex === 1
            ? [ptsSchemesFilter, discountSchemesFilter, freeQtySchemesFilter]
            : [ptsProductsFilter]
        }
        toggleSort={toggleSort}
      />
    );
  }
);
