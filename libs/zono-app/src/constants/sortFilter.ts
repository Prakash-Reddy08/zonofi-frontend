import { SortFilter } from './interface';

// sorting filter related to returns
const dateFilter: SortFilter = {
  name: 'BY DATE',
  ascText: 'Newest to Oldest',
  descText: 'Oldest to Newest',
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

export {
  dateFilter,
  batchCountFilter,
  returnAmountFilter,
  ptsProductsFilter,
  ptsSchemesFilter,
  discountSchemesFilter,
  freeQtySchemesFilter,
};
