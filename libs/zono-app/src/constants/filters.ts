import {
  ListFilterInput,
  ListFilterKeys,
  MobileSiftScreen,
  SortDirection,
  SortFilterInput,
  SortFilterKeys,
} from '@zonofi/seller-rtk-store';

export const LIST_FILTERS_MAP: Partial<ListFilterInput> = {
  [ListFilterKeys.ImportSource]: {
    multiSelect: false,
    value: [
      {
        id: 'manual',
        value: 'Manual Order',
        selected: false,
      },
      {
        id: 'whatsapp',
        value: 'WhatsApp Order',
        selected: false,
      },
    ],
  },
  [ListFilterKeys.InvoiceStatus]: {
    multiSelect: false,
    value: [
      { id: '', value: 'All', selected: true, isDefault: true },
      { id: 'PD', value: 'Paid', selected: false },
      {
        id: 'P',
        value: 'Pending',
        selected: false,
      },
      {
        id: 'PP',
        value: 'Partially paid',
        selected: false,
      },
      {
        id: 'C',
        value: 'Cancelled',
        selected: false,
      },
      {
        id: 'OD',
        value: 'Over due',
        selected: false,
      },
      {
        id: 'UD',
        value: 'Un paid',
        selected: false,
      },
    ],
  },
};

export const SORT_FILTERS: Partial<Record<MobileSiftScreen, SortFilterInput>> =
  {
    [MobileSiftScreen.ORDERS]: {
      [SortFilterKeys.Date]: {
        field: 'orderPlacedAt',
        display: {
          ASC: 'Oldest to Newest',
          DESC: 'Newest to Oldest',
        },
        isDefault: SortDirection.DESCENDING,
        selected: false,
      },
      [SortFilterKeys.SkuCount]: {
        field: 'skuCount',
        display: {
          ASC: 'Low to High',
          DESC: 'High to Low',
        },
        selected: false,
      },
      [SortFilterKeys.OrderAmount]: {
        field: 'orderedAmount',
        display: {
          ASC: 'Low to High',
          DESC: 'High to Low',
        },
        selected: false,
      },
      [SortFilterKeys.OrderSavings]: {
        field: 'orderSavings',
        display: {
          ASC: 'Low to High',
          DESC: 'High to Low',
        },
        selected: false,
      },
    },
  };
