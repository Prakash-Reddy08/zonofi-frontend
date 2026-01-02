import {
  getCustomerContactData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { useState, useEffect } from 'react';

export const useGrowCustomerContacts = () => {
  const [customerContactDrawer, setCustomerContactDrawer] = useState<{
    isOpen: boolean;
    status: string;
  }>({
    isOpen: false,
    status: 'new',
  });

  const getCustomerContactsDetails = useAppSelector(getCustomerContactData);

  return {
    contactsList: getCustomerContactsDetails,
    customerContactDrawer,
    setCustomerContactDrawer,
  };
};
