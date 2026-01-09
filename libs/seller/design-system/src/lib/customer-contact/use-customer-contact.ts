import { i18nService } from '@zonofi/i18n';
import {
  dispatch,
  getCustomerContactData,
  getWorkspaceId,
  removeCustomerContacts,
  useAppSelector,
  useLazyDeleteCustomerContactQuery,
} from '@zonofi/seller-rtk-store';
import React, { useState, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';

export const useCustomerContact = () => {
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

  const dialCode = i18nService.getCurrentDialCode();

  const deleteContact = async (id: string, isNew: boolean) => {
    if (!isNew) {
      contactIdRef.current = id;
      customerDeleteRequest({
        id,
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    } else dispatch(removeCustomerContacts(id));
  };

  useEffect(() => {
    if (customerDeleteResponse?.isSuccess) {
      dispatch(removeCustomerContacts(contactIdRef.current));
      contactIdRef.current = '';
      toast.success('removed successfully');
    }
  }, [customerDeleteResponse]);

  return {
    contactsList: getCustomerContactsDetails,
    customerContactDrawer,
    setCustomerContactDrawer,
    deleteContact,
    showDeletePopup,
    setShowDeletePopup,
    dialCode,
  };
};
