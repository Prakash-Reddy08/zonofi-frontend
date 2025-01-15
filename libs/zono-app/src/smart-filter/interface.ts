import {
  BooleanFilterKeys,
  ListFilterKeys,
  MobileSiftScreen,
  SectionFilterKeys,
  TreeFilterKeys,
} from '@zonofi/seller-rtk-store';

export interface FilterCommonProps {
  screen: MobileSiftScreen;
}

export type FilterSelectionItemOptions =
  | BooleanFilterKeys
  | ListFilterKeys
  | SectionFilterKeys
  | TreeFilterKeys
  | 'Sort';

export interface FilterSelectionOptionProps extends FilterCommonProps {
  item: FilterSelectionItemOptions;
}
