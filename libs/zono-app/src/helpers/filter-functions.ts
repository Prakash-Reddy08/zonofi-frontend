import { FilterInputs } from '@zonofi/seller-rtk-store';
import { SortField } from '../constants';

export const getSelectedFilterIds = (
  appliedFilters: FilterInputs,
  key: string
): string[] => {
  const listInputItem = appliedFilters?.listInputItem;
  const selectedFilters = listInputItem && Object.entries(listInputItem);
  const found = selectedFilters?.find(([k]) => k === key);
  return found
    ? found[1]?.filter((x: any) => x.selected)?.map((x: any) => x.id)
    : [];
};

export const getSelectedFilterValues = (
  appliedFilters: FilterInputs,
  key: string
) => {
  const listInputItem = appliedFilters?.listInputItem;
  const selectedFilters = listInputItem && Object.entries(listInputItem);
  const found = selectedFilters?.find(([k]) => k === key);
  return found
    ? found[1]?.filter((x: any) => x.selected)?.map((x: any) => x.value)
    : [];
};

export const isInitialSort = (
  initialSort: SortField,
  currentSort: SortField
) => {
  return (
    initialSort.field === currentSort.field &&
    initialSort.direction === currentSort.direction
  );
};
