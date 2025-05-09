import { ColumnConfig, CustomFieldsDrawerTabelColumnKey } from '../model';

export const CustomFieldsDrawerTableConfig: Record<
  CustomFieldsDrawerTabelColumnKey,
  ColumnConfig
> = {
  displayName: {
    name: 'Display Name',
  },
  type: {
    name: 'Type',
  },
  actions: {
    name: 'Actions',
    isComponent: true,
  },
};
