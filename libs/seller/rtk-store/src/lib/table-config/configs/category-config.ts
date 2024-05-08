import { CategoryColumnKey, ColumnConfig } from '../model';

export const categoryConfig: Record<CategoryColumnKey, ColumnConfig> = {
    categories: {
    name: 'Categories',
  },

  code: {
    name: 'Code',
  },
  parentCategory: {
    name: 'Parent Category',
  },
  products: { name: 'No of Products' },
  customers: {name: 'No of Customers'},
  actions: {
    name: '',
    field: 'component',
    alignment: 'flex-end',
  },
};
