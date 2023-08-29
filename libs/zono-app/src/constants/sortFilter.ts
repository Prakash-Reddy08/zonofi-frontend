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

export { dateFilter, batchCountFilter, returnAmountFilter };
