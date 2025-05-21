import { ColumnConfig } from "@zonofi/seller-rtk-store";

export const customerColumnConfig: Record<any, ColumnConfig> = {
    customer: {
      name: 'Customer Name',
      isComponent: true
    },
    routes: {
      name: 'Routes',
      isComponent: true
    },
    segments: {
      name: 'Segments',
      isComponent: true
    },
    action: {
      name: '',
      alignment: 'flex-end',
      isComponent: true,
    },
  };