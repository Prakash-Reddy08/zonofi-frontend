import {
  DateRangeItem,
  ListFilterInput,
  ListFilterKeys,
  MobileSiftScreen,
  SortDirection,
  SortFilterInput,
  TreeFilterKeys,
} from '@zonofi/seller-rtk-store';
import Strings from './strings';
import { FilterSelectionItemOptions, TemplateTypeEnum } from '../types';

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
  [ListFilterKeys.SchemeType]: {
    multiSelect: true,
    value: [
      { id: 'buy_x_get_y_free', value: 'Free Product', selected: false },
      { id: 'product_discount', value: 'Offer', selected: false },
    ],
  },
  [ListFilterKeys.TemplateType]: {
    multiSelect: false,
    value: [
      {
        id: TemplateTypeEnum.ALL,
        value: TemplateTypeEnum.ALL,
        selected: true,
        isDefault: true,
      },
      {
        id: TemplateTypeEnum.ONE_FORM,
        value: TemplateTypeEnum.ONE_FORM,
        selected: false,
      },
      {
        id: TemplateTypeEnum.CAROUSAL,
        value: TemplateTypeEnum.CAROUSAL,
        selected: false,
      },
    ],
  },
  [ListFilterKeys.CustomerStatus]: {
    multiSelect: false,
    value: [
      { id: '', value: 'All', selected: true, isDefault: true },
      { id: '1', value: 'Unlocked', selected: false },
      { id: '0', value: 'Locked', selected: false },
    ],
  },
  [ListFilterKeys.OnboardingStatus]: {
    multiSelect: false,
    value: [
      { id: 'N', value: 'Not Invited', selected: false },
      { id: 'P', value: 'Invited', selected: false },
      { id: 'A', value: 'Accepted', selected: false },
      { id: 'M', value: 'New Entry', selected: false },
    ],
  },
  [ListFilterKeys.SchemeStatus]: {
    multiSelect: false,
    value: [
      {
        id: '',
        value: 'All',
        selected: true,
        isDefault: true,
      },
      { id: 'ACTIVE', value: 'Active', selected: false },
      {
        id: 'COMING_SOON',
        value: 'Coming Soon',
        selected: false,
      },
      {
        id: 'EXPIRED',
        value: 'Expired',
        selected: false,
      },
    ],
  },
  [ListFilterKeys.Status]: {
    multiSelect: false,
    value: [
      {
        id: 'ACTIVE',
        value: 'Active',
        selected: false,
      },
      { id: 'INACTIVE', value: 'Inactive', selected: false },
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
  Pts = 'By Pts',
  Discount = 'By Discount',
  FreeQuantity = 'By Free Quantity',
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
    [MobileSiftScreen.SCHEMES]: {
      [SortFilterKeys.Pts]: {
        field: 'ProductPrice',
        display: DisplaySortValue,
        selected: false,
      },
      [SortFilterKeys.Discount]: {
        field: 'discount',
        display: DisplaySortValue,
        selected: false,
      },
      [SortFilterKeys.FreeQuantity]: {
        field: 'freeQty',
        display: DisplaySortValue,
        selected: false,
      },
    },
    [MobileSiftScreen.PRODUCTS]: {
      [SortFilterKeys.Pts]: {
        field: 'price',
        display: DisplaySortValue,
        selected: false,
      },
    },
  };

export enum DateRangeKeys {
  Today = 'Today',
  Yesterday = 'Yesterday',
  ThisWeek = 'This Week',
  LastWeek = 'Last Week',
  ThisMonth = 'This Month',
  Last3Months = 'Last 3 Months',
}

const getDate = (diff: number = 0) => {
  const date = new Date();
  const diffDays = date.getDate() - diff;
  return new Date(date.setDate(diffDays));
};

const formatDate = (date: Date) =>
  new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));

export const DATE_RANGE_FILTER_STATES: Record<DateRangeKeys, DateRangeItem> = {
  [DateRangeKeys.Today]: {
    startDate: formatDate(getDate()),
    endDate: formatDate(getDate()),
  },
  [DateRangeKeys.Yesterday]: {
    startDate: formatDate(getDate(1)),
    endDate: formatDate(getDate(1)),
  },
  [DateRangeKeys.ThisWeek]: {
    startDate: formatDate(getDate(new Date().getDay())),
    endDate: formatDate(getDate()),
  },
  [DateRangeKeys.LastWeek]: {
    startDate: formatDate(getDate(new Date().getDay() + 8)),
    endDate: formatDate(formatDate(getDate(new Date().getDay() + 1))),
  },
  [DateRangeKeys.ThisMonth]: {
    startDate: formatDate(
      new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    ),
    endDate: formatDate(getDate()),
  },
  [DateRangeKeys.Last3Months]: {
    startDate: formatDate(
      new Date(new Date().getFullYear(), new Date().getMonth() - 3, 1)
    ),
    endDate: formatDate(getDate()),
  },
};

export const CHIP_FILTER_MAP: Partial<
  Record<MobileSiftScreen, FilterSelectionItemOptions>
> = {
  [MobileSiftScreen.ORDERS]: ListFilterKeys.OrderStatus,
  [MobileSiftScreen.INVOICES]: ListFilterKeys.InvoiceStatus,
  [MobileSiftScreen.PAYMENTS]: ListFilterKeys.PaymentStatus,
  [MobileSiftScreen.PRODUCTS]: TreeFilterKeys.Categories,
  [MobileSiftScreen.SCHEMES]: ListFilterKeys.SchemeStatus,
};

export const TAB_TO_SIFT_SCREEN_MAP: Partial<Record<string, MobileSiftScreen>> =
  {
    [Strings.ORDERS]: MobileSiftScreen.ORDERS,
    [Strings.INVOICES]: MobileSiftScreen.INVOICES,
    [Strings.PAYMENTS]: MobileSiftScreen.PAYMENTS,
    [Strings.PRODUCTS]: MobileSiftScreen.PRODUCTS,
    [Strings.SCHEMES]: MobileSiftScreen.SCHEMES,
  };

export const DEFAULT_DATE_RANGE_MAP: Partial<
  Record<MobileSiftScreen, DateRangeItem>
> = {
  [MobileSiftScreen.ORDERS]: DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
  [MobileSiftScreen.INVOICES]:
    DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
  [MobileSiftScreen.PAYMENTS]:
    DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
  [MobileSiftScreen.SCHEMES]: DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
};

export const CHIP_FILTER_ICON_MAP: Partial<
  Record<FilterSelectionItemOptions, { [k: string]: string }>
> = {
  [ListFilterKeys.SchemeStatus]: {
    ACTIVE: 'Active',
    COMING_SOON: 'ExpiringSoon',
    EXPIRED: 'Expired',
  },
};
