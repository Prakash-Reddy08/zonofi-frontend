import { MobileSiftScreen } from '@zonofi/seller-rtk-store';
import { FilterSelectionItemOptions } from '../types';

export interface FilterCommonProps {
  screen: MobileSiftScreen;
  hideFilters?: FilterSelectionItemOptions[];
}

export interface FilterSelectionOptionProps extends FilterCommonProps {
  item: FilterSelectionItemOptions;
}
