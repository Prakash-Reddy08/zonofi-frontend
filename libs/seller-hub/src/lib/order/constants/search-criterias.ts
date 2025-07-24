import { SearchCriteriaItems } from '../../components';

export const searchCriterias: SearchCriteriaItems[] = [
  {
    id: 'searchKeyword',
    name: 'Order Number',
    placeholder: 'Search by Order Number',
    searchResults: [],
    onSearch: () => {
      console.log('Search by order number');
    },
  },
  {
    id: 'invoiceId',
    name: 'Invoices',
    placeholder: 'Search by invoice number',
    searchResults: [],
    onSearch: () => {
      console.log('Search by userId or Team Member');
    },
  },
  {
    id: 'customerId',
    name: 'Customer',
    placeholder: 'Search by customer',
    searchResults: [],
    onSearch: () => {
      console.log('Search by customerId');
    },
  },
  {
    id: 'userId',
    name: 'Team Member',
    placeholder: 'Search by team member',
    searchResults: [],
    onSearch: () => {
      console.log('Search by userId or Team Member');
    },
  },
  {
    id: 'productVariantIds',
    name: 'Product',
    placeholder: 'Search by product',
    searchResults: [],
    onSearch: () => {
      console.log('Search by productVariantId');
    },
  },
];

export const searchCriteriasScreenMap: Record<string, string[]> = {
  orders: ['searchKeyword', 'customerId', 'productVariantIds', 'userId'],
  invoices: ['invoiceId', 'customerId'],
};

export const getSearchCriterias = (
  screen: keyof typeof searchCriteriasScreenMap
) => {
  return searchCriterias.filter((criteria) =>
    searchCriteriasScreenMap[screen].includes(
      criteria.id as keyof typeof searchCriteriasScreenMap
    )
  );
};
