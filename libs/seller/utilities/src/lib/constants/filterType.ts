export const orderFilters = [
  { name: 'Cancelled', value: ['Cancelled'] },
  { name: 'Confirmed', value: ['Confirmed'] },
  {
    name: 'Active',
    value: ['Modifying', 'PaymentAuthorized'],
  },
  {
    name: 'Waiting for Confirmation',
    value: ['WaitingForCNF'],
  },
];
