import React, { useState } from 'react';

export const useCustomerContact = () => {
  const [customerContactDrawer, setCustomerContactDrawer] =
    useState<boolean>(true);

  const dummyContactDetails = [
    {
      id: '1',
      name: 'Meera Gupta',
      mobile: '909343234',
    },
    {
      id: '2',
      name: 'ZoAI',
      mobile: '343434343',
    },
    {
      id: '3',
      name: 'Rahul Sharma',
      mobile: '9876543210',
    },
    {
      id: '4',
      name: 'Anita Verma',
      mobile: '9123456789',
    },
    {
      id: '5',
      name: 'Karan Patel',
      mobile: '9988776655',
    },
  ];

  const [contactsList, setContactsList] = useState(dummyContactDetails);

  return {
    contactsList,
    customerContactDrawer,
    setCustomerContactDrawer,
  };
};
