import {
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';

export interface SelectedFilterInput {
  list: ListInputItemOptions;
  string: StringInputItemOptions;
  sort: boolean;
}

export interface SortFilter {
  name: string;
  ascText: string;
  descText: string;
  sortField: string;
}
