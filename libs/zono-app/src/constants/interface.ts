import {
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { SortDirection } from './enum';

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

export interface SortField {
  field: string;
  direction: SortDirection;
}

export interface ICategory {
  category: string;
  subCategory?: ICategory;
}
