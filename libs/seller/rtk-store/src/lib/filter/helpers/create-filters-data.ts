import { camelCase, isEmpty, startCase } from 'lodash';
import {
  FiltersData,
  InputItem,
  ListFilterInput,
  ListFilterKeys,
  Mappings,
} from '../model';

export const createFiltersData = <T>(
  data: T,
  mappings: Mappings<T>[]
): FiltersData => {
  const listMappings = mappings.filter(
    ({ filterType }) => filterType === 'list'
  );

  const listFilter: Partial<ListFilterInput> = {};

  listMappings.forEach(
    ({ dataKey, idKey, valueKey, filterKey, multiSelect }) => {
      const items = data[dataKey];
      if (Array.isArray(items)) {
        const inputItems: InputItem[] = [];
        if (typeof items[0] === 'string') {
          inputItems.push(...mapStringInput(items));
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

const mapStringInput = (data: string[]): InputItem[] => {
  return data
    .map((x) => ({
      id: x,
      value: startCase(camelCase(x)),
      selected: false,
    }))
    .filter(({ value }) => !isEmpty(value));
};
