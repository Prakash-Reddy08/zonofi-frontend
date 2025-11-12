import {
  DateRangeItem,
  ListFilterInput,
  ListFilterKeys,
  MobileSiftScreen,
  SortDirection,
  SortFilterInput,
  TreeFilterKeys,
} from '@zonofi/seller-rtk-store';
import { FilterSelectionItemOptions, TemplateTypeEnum } from '../types';
import { Strings } from '../locales';

// Getter function that returns the filters map
const getListFiltersMapInternal = (): Partial<ListFilterInput> => ({
  [ListFilterKeys.ImportSource]: {
    multiSelect: false,
    value: [
      {
        id: 'manual',
        value: Strings.MANUAL_ORDER,
        selected: false,
      },
      {
        id: 'whatsapp',
        value: Strings.WHATSAPP_ORDER,
        selected: false,
      },
    ],
  },
  [ListFilterKeys.LedgerTransaction]: {
    multiSelect: false,
    value: [
      { id: '', value: Strings.ALL, selected: true, isDefault: true },
      { id: 'INV', value: Strings.PURCHASE_INVOICE, selected: false },
      { id: 'DN', value: Strings.DEBIT_NOTE, selected: false },
      { id: 'CN', value: Strings.CREDIT_NOTE, selected: false },
      { id: 'PYMNT', value: Strings.PAYMENT_TRANSACTION, selected: false },
    ],
  },
  [ListFilterKeys.SchemeType]: {
    multiSelect: true,
    value: [
      { id: 'buy_x_get_y_free', value: Strings.FREE_PRODUCT, selected: false },
      { id: 'product_discount', value: Strings.OFFER, selected: false },
    ],
  },
  [ListFilterKeys.TemplateType]: {
    multiSelect: false,
    value: [
      {
        id: TemplateTypeEnum.ALL,
        value: Strings.ALL,
        selected: true,
        isDefault: true,
      },
      {
        id: TemplateTypeEnum.ONE_FORM,
        value: Strings.ONE_FORM,
        selected: false,
      },
      {
        id: TemplateTypeEnum.CAROUSAL,
        value: Strings.CAROUSAL,
        selected: false,
      },
    ],
  },
  [ListFilterKeys.CustomerStatus]: {
    multiSelect: false,
    value: [
      { id: '', value: Strings.ALL, selected: true, isDefault: true },
      { id: '1', value: Strings.UNLOCKED, selected: false },
      { id: '0', value: Strings.LOCKED, selected: false },
    ],
  },
  [ListFilterKeys.OnboardingStatus]: {
    multiSelect: false,
    value: [
      { id: 'N', value: Strings.NOT_INVITED, selected: false },
      { id: 'P', value: Strings.INVITED, selected: false },
      { id: 'A', value: Strings.ACCEPTED, selected: false },
      { id: 'M', value: Strings.NEW_ENTRY, selected: false },
    ],
  },
  [ListFilterKeys.SchemeStatus]: {
    multiSelect: false,
    value: [
      {
        id: '',
        value: Strings.ALL,
        selected: true,
        isDefault: true,
      },
      { id: 'ACTIVE', value: Strings.ACTIVE, selected: false },
      {
        id: 'COMING_SOON',
        value: Strings.COMING_SOON,
        selected: false,
      },
      {
        id: 'EXPIRED',
        value: Strings.EXPIRED,
        selected: false,
      },
    ],
  },
  [ListFilterKeys.Status]: {
    multiSelect: false,
    value: [
      {
        id: 'ACTIVE',
        value: Strings.ACTIVE,
        selected: false,
      },
      { id: 'INACTIVE', value: Strings.INACTIVE, selected: false },
    ],
  },
  [ListFilterKeys.DispatchStatus]: {
    multiSelect: false,
    value: [
      { id: '', value: Strings.ALL, selected: true, isDefault: true },
      { id: 'Dispatched', value: Strings.DISPATCHED, selected: false },
      { id: 'Delivered', value: Strings.DELIVERED, selected: false },
    ],
  },
  [ListFilterKeys.ConversationStatus]: {
    multiSelect: false,
    value: [
      { id: '', value: Strings.ALL, selected: true, isDefault: true },
      {
        id: 'AssignedToMe',
        value: Strings.AASIGNED_TO_ME,
        selected: false,
      },
      { id: 'Open', value: Strings.OPEN, selected: false },
      {
        id: 'InProgress',
        value: Strings.IN_PROGRESS,
        selected: false,
      },
      { id: 'Close', value: Strings.CLOSED, selected: false },
    ],
  },
  [ListFilterKeys.ThreadStatus]: {
    multiSelect: false,
    value: [
      { id: '', value: Strings.ALL, selected: true, isDefault: true },
      { id: 'unread', value: Strings.UNREAD, selected: false },
    ],
  },
});

// Export as getter with Proxy to maintain the same API
export const LIST_FILTERS_MAP = new Proxy({} as Partial<ListFilterInput>, {
  get(_target, prop) {
    const filters = getListFiltersMapInternal();
    return filters[prop as keyof typeof filters];
  },
  ownKeys() {
    return Reflect.ownKeys(getListFiltersMapInternal());
  },
  getOwnPropertyDescriptor(_target, prop) {
    const filters = getListFiltersMapInternal();
    return Object.getOwnPropertyDescriptor(filters, prop);
  },
});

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

const getDisplaySortDate = (): Record<SortDirection, string> => ({
  ASC: Strings.OLDEST_TO_NEWEST,
  DESC: Strings.NEWEST_TO_OLDEST,
});

const getDisplaySortValue = (): Record<SortDirection, string> => ({
  ASC: Strings.LOW_TO_HIGH,
  DESC: Strings.HIGH_TO_LOW,
});

const getSortFiltersInternal = (): Partial<
  Record<MobileSiftScreen, SortFilterInput>
> => {
  const DisplaySortDate = getDisplaySortDate();
  const DisplaySortValue = getDisplaySortValue();

  return {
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
};

export const SORT_FILTERS = new Proxy(
  {} as Partial<Record<MobileSiftScreen, SortFilterInput>>,
  {
    get(_target, prop) {
      const filters = getSortFiltersInternal();
      return filters[prop as keyof typeof filters];
    },
    ownKeys() {
      return Reflect.ownKeys(getSortFiltersInternal());
    },
    getOwnPropertyDescriptor(_target, prop) {
      const filters = getSortFiltersInternal();
      return Object.getOwnPropertyDescriptor(filters, prop);
    },
  }
);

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
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const DATE_RANGE_FILTER_STATES: Record<DateRangeKeys, DateRangeItem> = {
  [DateRangeKeys.Today]: {
    startDate: formatDate(getDate()),
    endDate: formatDate(getDate(-1)),
  },
  [DateRangeKeys.Yesterday]: {
    startDate: formatDate(getDate(1)),
    endDate: formatDate(getDate()),
  },
  [DateRangeKeys.ThisWeek]: {
    startDate: formatDate(getDate(new Date().getDay())),
    endDate: formatDate(getDate(-1)),
  },
  [DateRangeKeys.LastWeek]: {
    startDate: formatDate(getDate(new Date().getDay() + 8)),
    endDate: formatDate(formatDate(getDate(new Date().getDay() + 1))),
  },
  [DateRangeKeys.ThisMonth]: {
    startDate: formatDate(
      new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    ),
    endDate: formatDate(getDate(-1)),
  },
  [DateRangeKeys.Last3Months]: {
    startDate: formatDate(
      new Date(new Date().getFullYear(), new Date().getMonth() - 3, 1)
    ),
    endDate: formatDate(getDate(-1)),
  },
};

export const CHIP_FILTER_MAP: Partial<
  Record<MobileSiftScreen, FilterSelectionItemOptions>
> = {
  [MobileSiftScreen.ORDERS]: ListFilterKeys.OrderStatus,
  [MobileSiftScreen.INVOICES]: ListFilterKeys.InvoiceStatus,
  [MobileSiftScreen.PAYMENTS]: ListFilterKeys.PaymentStatus,
  [MobileSiftScreen.PRODUCTS]: TreeFilterKeys.ProductStatus,
  [MobileSiftScreen.SCHEMES]: ListFilterKeys.SchemeStatus,
  [MobileSiftScreen.DISPATCH]: ListFilterKeys.DispatchStatus,
  [MobileSiftScreen.CONVERSATIONS]: ListFilterKeys.ConversationStatus,
};

const getTabToSiftScreenMapInternal = (): Partial<
  Record<string, MobileSiftScreen>
> => ({
  [Strings.ORDERS]: MobileSiftScreen.ORDERS,
  [Strings.INVOICES]: MobileSiftScreen.INVOICES,
  [Strings.PAYMENTS]: MobileSiftScreen.PAYMENTS,
  [Strings.PRODUCTS]: MobileSiftScreen.PRODUCTS,
  [Strings.SCHEMES]: MobileSiftScreen.SCHEMES,
  [Strings.DISPATCH_NOTE]: MobileSiftScreen.DISPATCH,
});

export const TAB_TO_SIFT_SCREEN_MAP = new Proxy(
  {} as Partial<Record<string, MobileSiftScreen>>,
  {
    get(_target, prop) {
      const map = getTabToSiftScreenMapInternal();
      return map[prop as keyof typeof map];
    },
    ownKeys() {
      return Reflect.ownKeys(getTabToSiftScreenMapInternal());
    },
    getOwnPropertyDescriptor(_target, prop) {
      const map = getTabToSiftScreenMapInternal();
      return Object.getOwnPropertyDescriptor(map, prop);
    },
  }
);

export const DEFAULT_DATE_RANGE_MAP: Partial<
  Record<MobileSiftScreen, DateRangeItem>
> = {
  [MobileSiftScreen.ORDERS]: DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
  [MobileSiftScreen.INVOICES]:
    DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
  [MobileSiftScreen.PAYMENTS]:
    DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
  [MobileSiftScreen.SCHEMES]: DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
  [MobileSiftScreen.DAYBOOK]: DATE_RANGE_FILTER_STATES[DateRangeKeys.Today],
  [MobileSiftScreen.LEDGER]: DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
  [MobileSiftScreen.CAMPAIGNS]:
    DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
  [MobileSiftScreen.DISPATCH]:
    DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
  [MobileSiftScreen.CONVERSATIONS]:
    DATE_RANGE_FILTER_STATES[DateRangeKeys.ThisMonth],
};

export const CHIP_FILTER_ICON_MAP: Record<string, Record<string, string>> = {
  [ListFilterKeys.SchemeStatus]: {
    ACTIVE: 'Active',
    COMING_SOON: 'ExpiringSoon',
    EXPIRED: 'Expired',
  },
};
