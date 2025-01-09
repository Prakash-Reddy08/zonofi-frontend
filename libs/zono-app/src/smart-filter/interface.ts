import {
  ListFilterKeys,
  MobileSiftScreen,
  SectionFilterKeys,
  TreeFilterKeys,
} from '@zonofi/seller-rtk-store';

export interface FilterCommonProps {
  screen: MobileSiftScreen;
}

export interface FilterSelectionOptionProps extends FilterCommonProps {
  item: ListFilterKeys | SectionFilterKeys | TreeFilterKeys;
}
