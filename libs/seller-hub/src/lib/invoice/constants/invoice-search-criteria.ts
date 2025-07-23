import { SearchCriteriaItems } from '../../components';

export const searchCriterias: SearchCriteriaItems[] = [
  {
    id: 'customerId',
    name: 'Customer',
    placeholder: 'Search by customer name',
    searchResults: [],
    onSearch: () => {
      console.log('Search by customerId');
    },
  },
  {
    id: 'searchKey',
    name: 'Invoice',
    placeholder: 'Search by invoice number',
    searchResults: [],
    onSearch: () => {
      console.log('Search by invoice number selected');
    },
  },
];
