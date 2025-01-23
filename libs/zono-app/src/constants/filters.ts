import {
  ListFilterInput,
  ListFilterKeys,
  MobileSiftScreen,
  SortDirection,
  SortFilterInput,
} from '@zonofi/seller-rtk-store';
import Strings from './strings';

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
  [ListFilterKeys.PaymentStatus]: {
    multiSelect: false,
    value: [
      {
        id: '',
        value: 'All',
        selected: true,
        isDefault: true,
      },
      {
        id: 'SNT',
        value: 'Sent',
        selected: false,
      },
      {
        id: 'CNF',
        value: 'Confirmed',
        selected: false,
      },
    ],
  },
  [ListFilterKeys.LedgerTransaction]: {
    multiSelect: false,
    value: [
      { id: '', value: 'All', selected: true, isDefault: true },
      { id: 'INV', value: 'Purchase Invoice', selected: false },
      { id: 'DN', value: 'Debit Note', selected: false },
      { id: 'CN', value: 'Credit Note', selected: false },
      { id: 'PYMNT', value: 'Payment Transaction', selected: false },
    ],
  },
};

enum SortFilterKeys {
  Date = 'By Date',
  SkuCount = 'By Sku Count',
  OrderAmount = 'By Order Amount',
  OrderSavings = 'By Order Savings',
  InvoiceDate = 'By Invoice Date',
  DueDate = 'By Due Date',
  InvoiceAmount = 'By Invoice Amount',
  AmountPaid = 'By Amount Paid',
  TransactionDate = 'By Transation Date',
  Amount = 'By Amount',
}

const DisplaySortDate: Record<SortDirection, string> = {
  ASC: 'Oldest to Newest',
  DESC: 'Newest to Oldest',
};

const DisplaySortValue: Record<SortDirection, string> = {
  ASC: 'Low to High',
  DESC: 'High to Low',
};

export const SORT_FILTERS: Partial<Record<MobileSiftScreen, SortFilterInput>> =
  {
    [MobileSiftScreen.ORDERS]: {
      [SortFilterKeys.Date]: {
        field: 'orderPlacedAt',
        display: DisplaySortDate,
        isDefault: SortDirection.DESCENDING,
        selected: false,
      },
      [SortFilterKeys.SkuCount]: {
        field: 'skuCount',
        display: DisplaySortValue,
        selected: false,
      },
      [SortFilterKeys.OrderAmount]: {
        field: 'orderedAmount',
        display: DisplaySortValue,
        selected: false,
      },
      [SortFilterKeys.OrderSavings]: {
        field: 'orderSavings',
        display: DisplaySortValue,
        selected: false,
      },
    },
    [MobileSiftScreen.INVOICES]: {
      [SortFilterKeys.InvoiceDate]: {
        field: 'invoiceDate',
        display: DisplaySortDate,
        selected: false,
      },
      [SortFilterKeys.DueDate]: {
        field: 'dueDate',
        display: DisplaySortDate,
        selected: false,
      },
      [SortFilterKeys.InvoiceAmount]: {
        field: 'invoiceAmount',
        display: DisplaySortValue,
        selected: false,
      },
      [SortFilterKeys.AmountPaid]: {
        field: 'paidAmount',
        display: DisplaySortValue,
        selected: false,
      },
    },
    [MobileSiftScreen.CAMPAIGNS]: {
      [SortFilterKeys.Date]: {
        field: 'createdDate',
        display: DisplaySortDate,
        isDefault: SortDirection.DESCENDING,
        selected: false,
      },
    },
    [MobileSiftScreen.LEDGER]: {
      [SortFilterKeys.TransactionDate]: {
        field: 'date',
        display: DisplaySortDate,
        selected: false,
      },
      [SortFilterKeys.Amount]: {
        field: 'balance',
        display: DisplaySortValue,
        selected: false,
      },
    },
  };

export const CHIP_FILTER_MAP: Partial<
  Record<MobileSiftScreen, ListFilterKeys>
> = {
  [MobileSiftScreen.ORDERS]: ListFilterKeys.OrderStatus,
  [MobileSiftScreen.INVOICES]: ListFilterKeys.InvoiceStatus,
  [MobileSiftScreen.PAYMENTS]: ListFilterKeys.PaymentStatus,
};

export const TAB_TO_SIFT_SCREEN_MAP: Partial<Record<string, MobileSiftScreen>> =
  {
    [Strings.ORDERS]: MobileSiftScreen.ORDERS,
    [Strings.INVOICES]: MobileSiftScreen.INVOICES,
    [Strings.PAYMENTS]: MobileSiftScreen.PAYMENTS,
  };
