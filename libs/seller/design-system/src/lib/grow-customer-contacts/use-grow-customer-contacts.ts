import {
  dispatch,
  getCustomerContactData,
  getWorkspaceId,
  removeCustomerContacts,
  useAppSelector,
  useLazyDeleteCustomerContactQuery,
} from '@zonofi/seller-rtk-store';
import React, { useState, useEffect, useRef } from 'react';

export const useGrowCustomerContacts = () => {
  const [customerContactDrawer, setCustomerContactDrawer] = useState<{
    isOpen: boolean;
    status: string;
  }>({
    isOpen: false,
    status: 'new',
  });
  let contactId = '';
  const [showDeletePopup, setShowDeletePopup] = useState({
    isOpen: false,
    index: 0,
  });

  const [customerDeleteRequest, customerDeleteResponse] =
    useLazyDeleteCustomerContactQuery();
  const contactIdRef = useRef<string>('');

  const getCustomerContactsDetails = useAppSelector(getCustomerContactData);

  const workspaceId = useAppSelector(getWorkspaceId);

  const deleteContact = async (id: string, isNew: boolean) => {
    if (!isNew) {
      // get customer details delete from API
      contactIdRef.current = id;
      customerDeleteRequest({
        id,
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
    // delete from  rtk store (redux)
    else dispatch(removeCustomerContacts(id));
  };

  useEffect(() => {
    // after delete existen customer delete from rtk store instead of calling Get customer API
    if (customerDeleteResponse?.isSuccess) {
      dispatch(removeCustomerContacts(contactIdRef.current));
      contactIdRef.current = '';
    }
  }, [customerDeleteResponse]);

  return {
    contactsList: getCustomerContactsDetails,
    customerContactDrawer,
    setCustomerContactDrawer,
    deleteContact,
    showDeletePopup,
    setShowDeletePopup,
  };
};
