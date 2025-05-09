import { ColumnConfig } from "@zonofi/seller-rtk-store";

export const customerColumnConfig: Record<any, ColumnConfig> = {
    customer: {
      name: 'Customer Name',
    },
    status: {
      name: 'Status',
      field: 'customerListStatusTag',
    },
    code: {
      name: 'Customer Code',
    },
    mobile: {
      name: 'Mobile Number',
    },
    action: {
      name: '',
      isComponent: true,
    },
  };