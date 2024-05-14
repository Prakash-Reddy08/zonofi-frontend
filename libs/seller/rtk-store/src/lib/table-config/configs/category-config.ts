import { CategoryColumnKey, ColumnConfig } from '../model';

export const categoryConfig: Record<CategoryColumnKey, ColumnConfig> = {
    categories: {
    name: 'Categories',
    isComponent: true,
  },

  code: {
    name: 'Code',
  },
  parentCategory: {
    name: 'Parent Category',
  },
  products: { name: 'Products' },
  customers: {name: 'Customers'},
  actions: {
    name: '',
    field: 'component',
    alignment: 'flex-end',
  },
};
