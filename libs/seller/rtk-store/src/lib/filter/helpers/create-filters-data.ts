import { camelCase, isEmpty, startCase } from 'lodash';
import {
  FiltersData,
  InputItem,
  ListFilterInput,
  ListFilterKeys,
  Mappings,
  SortField,
  SortFilterInput,
} from '../model';
import { getStatusFilters } from './status-filters';

export const createFiltersData = <T>(
  data: T,
  mappings: Mappings<T>[]
): FiltersData => {
  const listFilter: Partial<ListFilterInput> = {};

  mappings.forEach(
    ({
      dataKey,
      idKey,
      valueKey,
      filterKey,
      multiSelect,
      updateValues = false,
    }) => {
      const items = data[dataKey];
      if (Array.isArray(items)) {
        const inputItems: InputItem[] = [];
        if (typeof items[0] === 'string') {
          inputItems.push(...mapStringInput(items, updateValues));
        } else {
          inputItems.push(
            ...mapInputItems(
              items,
              idKey as keyof typeof items[0],
              valueKey as keyof typeof items[0]
            )
          );
        }
        listFilter[filterKey as ListFilterKeys] = {
          multiSelect: multiSelect ?? true,
          value: inputItems,
        };
      }
    }
  );

  return { listFilter };
};

const mapInputItems = <T>(
  data: T[],
  idKey: keyof T,
  valueKey: keyof T
): InputItem[] => {
  return data
    .map((item) => ({
      id: String(item[idKey]),
      value: String(item[valueKey]),
      selected: false,
    }))
    .filter(({ value }) => !['', 'null', 'undefined'].includes(value));
};

const mapStringInput = (data: string[], updateValues: boolean): InputItem[] => {
  if (updateValues)
    return getStatusFilters(data, false).filter(({ value }) => !isEmpty(value));
  return data
    .map((x) => ({
      id: x,
      value: startCase(camelCase(x)),
      selected: false,
    }))
    .filter(({ value }) => !isEmpty(value));
};

export const updateSortFilterData = (
  oldSort: SortFilterInput,
  newSort: SortFilterInput
): {
  updatedSort: SortFilterInput;
  hasSelectedSort: boolean;
  defaultSort?: SortField;
} => {
  const newSortFilter = { ...oldSort, ...newSort };

  const hasSelectedSort = Object.values(newSortFilter).some(
    ({ selected }) => selected
  );

  const defaultSort = Object.entries(newSortFilter).find(
    ([_, { isDefault }]) => isDefault
  );
  if (!hasSelectedSort && defaultSort) {
    const key = defaultSort[0];
    const sortFilter = defaultSort[1];
    newSortFilter[key] = {
      ...sortFilter,
      selected: sortFilter?.isDefault ?? false,
    };
  }

  let defaultSortField: SortField | undefined = undefined;
  if (defaultSort && defaultSort?.[1]?.isDefault) {
    defaultSortField = {
      field: defaultSort?.[1]?.field,
      direction: defaultSort?.[1]?.isDefault,
    };
  }

  return {
    updatedSort: newSortFilter,
    hasSelectedSort,
    defaultSort: defaultSortField,
  };
};

export const mergeFiltersData = (
  oldData: FiltersData,
  newData: FiltersData
): FiltersData => {
  const { booleanFilter, listFilter, sectionFilter, treeFilter } = oldData;

  return {
    booleanFilter: { ...booleanFilter, ...newData.booleanFilter },
    listFilter: { ...listFilter, ...newData.listFilter },
    sectionFilter: { ...sectionFilter, ...newData.sectionFilter },
    treeFilter: { ...treeFilter, ...newData.treeFilter },
    dateRange: newData.dateRange,
  };
};
