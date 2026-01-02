import {
  dispatch,
  getCustomerContactData,
  removeCustomerContacts,
  useAppSelector,
  useLazyDeleteCustomerContactQuery,
} from '@zonofi/seller-rtk-store';
import React, { useState, useEffect } from 'react';

export const useCustomerContact = () => {
  const [customerContactDrawer, setCustomerContactDrawer] = useState<{
    isOpen: boolean;
    status: string;
  }>({
    isOpen: false,
    status: 'new',
  });
  let contactId = '';

  const [customerDeleteRequest, customerDeleteResponse] =
    useLazyDeleteCustomerContactQuery();

  const getCustomerContactsDetails = useAppSelector(getCustomerContactData);

  const deleteContact = async (id: string) => {
    if (id) customerDeleteRequest({ id });
    else dispatch(removeCustomerContacts(id));

    contactId = id;
  };

  useEffect(() => {
    if (customerDeleteResponse?.isSuccess) {
      if (contactId) dispatch(removeCustomerContacts(contactId));
    }
  }, [customerDeleteResponse]);

  return {
    contactsList: getCustomerContactsDetails,
    customerContactDrawer,
    setCustomerContactDrawer,
    deleteContact,
  };
};
