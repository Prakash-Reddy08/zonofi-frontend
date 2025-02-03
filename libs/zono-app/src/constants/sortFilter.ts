import { SortDirection } from '@zonofi/seller-rtk-store';
import { SortField, SortFilter } from './interface';

// sorting filter related to returns
const dateFilter: SortFilter = {
  name: 'BY DATE',
  ascText: 'Oldest to Newest',
  descText: 'Newest to Oldest',
  sortField: 'date',
};

const batchCountFilter: SortFilter = {
  name: 'BY BATCH COUNT',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'batchCount',
};

const returnAmountFilter: SortFilter = {
  name: 'BY RETURN AMOUNT',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'grossTotal',
};

const orderDateFilter: SortFilter = {
  name: 'BY DATE',
  ascText: 'Oldest to Newest',
  descText: 'Newest to Oldest',
  sortField: 'orderDate',
};

const expiryDateFilter: SortFilter = {
  name: 'BY EXPIRY DATE',
  ascText: 'Oldest to Newest',
  descText: 'Newest to Oldest',
  sortField: 'expiryDate',
};

const returnQuantityFilter: SortFilter = {
  name: 'BY RETURN QTY',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'quantity',
};

const skuCountFilter: SortFilter = {
  name: 'BY SKU COUNT',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'skuCount',
};

const orderAmountFilter: SortFilter = {
  name: 'BY ORDER AMOUNT',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'orderedAmount',
};

const orderSavingsFilter: SortFilter = {
  name: 'BY ORDER SAVINGS',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'orderSavings',
};

const ptsProductsFilter: SortFilter = {
  name: 'BY PTS',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'price',
};

const ptsSchemesFilter: SortFilter = {
  name: 'BY PTS',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'ProductPrice',
};

const ptsReturnDetailsFilter: SortFilter = {
  name: 'BY PTS',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'pts',
};

const byTransactionDate: SortFilter = {
  name: 'BY TRANSACTION DATE',
  ascText: 'Oldest to Newest',
  descText: 'Newest to Oldest',
  sortField: 'date',
};

const byAmount: SortFilter = {
  name: 'BY Amount',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'balance',
};

const discountSchemesFilter: SortFilter = {
  name: 'BY DISCOUNT',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'discount',
};

const freeQtySchemesFilter: SortFilter = {
  name: 'BY FREE QUANTITY',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'freeQty',
};

const customerSortByOrder: SortFilter = {
  name: 'BY ORDER',
  ascText: 'Active',
  descText: 'Inactive',
  sortField: 'order',
};

const customerSortByValue: SortFilter = {
  name: 'BY VALUED CUSTOMERS',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'value',
};

const customerSortByOutstanding: SortFilter = {
  name: 'BY OUTSTANDING',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'outstand',
};

const invoiceDate: SortFilter = {
  name: 'BY INVOICE DATE',
  ascText: 'Oldest to Newest',
  descText: 'Newest to Oldest',
  sortField: 'invoiceDate',
};

const invoiceAmount: SortFilter = {
  name: 'BY INVOICE AMOUNT',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'invoiceAmount',
};

const dueDate: SortFilter = {
  name: 'BY DUE DATE',
  ascText: 'Oldest to Newest',
  descText: 'Newest to Oldest',
  sortField: 'dueDate',
};

const amountPaid: SortFilter = {
  name: 'BY AMOUNT PAID',
  ascText: 'Low to High',
  descText: 'High to Low',
  sortField: 'paidAmount',
};

const campaignDateFilter: SortFilter = {
  name: 'BY DATE',
  ascText: 'Oldest to Newest',
  descText: 'Newest to Oldest',
  sortField: 'createdDate',
};

export const SortFilters = {
  dateFilter,
  invoiceDate,
  invoiceAmount,
  dueDate,
  amountPaid,
  batchCountFilter,
  returnAmountFilter,
  orderAmountFilter,
  orderDateFilter,
  orderSavingsFilter,
  skuCountFilter,
  ptsProductsFilter,
  ptsSchemesFilter,
  discountSchemesFilter,
  freeQtySchemesFilter,
  expiryDateFilter,
  returnQuantityFilter,
  ptsReturnDetailsFilter,
  byTransactionDate,
  byAmount,
  customerSortByOrder,
  customerSortByValue,
  customerSortByOutstanding,
  campaignDateFilter,
};

const initialOrderSort: SortField = {
  field: 'orderDate',
  direction: SortDirection.DESCENDING,
};

const initialCampaignSort: SortField = {
  field: 'createdDate',
  direction: SortDirection.DESCENDING,
};

const initialReturnSort: SortField = {
  field: 'date',
  direction: SortDirection.DESCENDING,
};

const initialReturnDetailsSort: SortField = {
  field: 'pts',
  direction: SortDirection.DESCENDING,
};

const initialLedgerSort: SortField = {
  field: 'transactionDate',
  direction: SortDirection.DESCENDING,
};

const defaultInitialSort: SortField = {
  field: '',
  direction: SortDirection.ASCENDING,
};

export const InitialSortValues = {
  initialOrderSort,
  initialReturnSort,
  initialReturnDetailsSort,
  initialLedgerSort,
  defaultInitialSort,
  initialCampaignSort,
};
