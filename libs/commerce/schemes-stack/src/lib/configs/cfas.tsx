import { ColumnConfig } from "@zonofi/seller-rtk-store";

export const cfaColumnConfig: Record<any, ColumnConfig> = {
    cfa: {
      name: 'CFA Name & Code',
      field: 'multiLine',
    },
    mobile: {
      name: 'Mobile Number',
    },
    city: {
      name: 'City',
    },
    state: {
      name: 'State',
    },
    pincode: {
      name: 'Pincode',
    },
    action: {
      name: '',
      alignment: 'flex-end',
      isComponent: true,
    },
};