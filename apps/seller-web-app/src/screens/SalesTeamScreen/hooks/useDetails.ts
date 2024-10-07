export const useDetails = () => {
  const roleOption = [
    { name: 'Member', id: '1' },
    { name: 'Admin', id: '2' },
    { name: 'Catalouge Manager', id: '3' },
    { name: 'Order Manager', id: '4' },
    { name: 'Order Operator', id: '5' },
    { name: 'CRM User', id: '6' },
  ];

  const typeOption = [
    { name: 'CFA', id: '1' },
    { name: 'Sales', id: '2' },
    { name: 'Member', id: '3' },
  ];

  return { roleOption, typeOption };
};
