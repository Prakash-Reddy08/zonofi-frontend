import { SearchCriteriaItems } from '../../components';

export const searchCriterias: SearchCriteriaItems[] = [
  {
    id: 'customerId',
    name: 'Customer',
    placeholder: 'Search by customer name',
    searchResults: [],
    onSearch: () => {},
  },
  {
    id: 'searchKey',
    name: 'Invoice',
    placeholder: 'Search by invoice number',
    searchResults: [],
    onSearch: () => {},
  },
];
