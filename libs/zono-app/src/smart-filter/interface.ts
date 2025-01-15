import { MobileSiftScreen } from '@zonofi/seller-rtk-store';
import { FilterSelectionItemOptions } from '../types';

export interface FilterCommonProps {
  screen: MobileSiftScreen;
}

export interface FilterSelectionOptionProps extends FilterCommonProps {
  item: FilterSelectionItemOptions;
}
