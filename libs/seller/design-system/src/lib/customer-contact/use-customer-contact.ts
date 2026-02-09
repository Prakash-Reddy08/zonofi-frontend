import {
  dispatch,
  getCustomerContactData,
  getWorkspaceId,
  removeCustomerContact,
  useAppSelector,
  useLazyDeleteCustomerContactQuery,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { i18nService } from '@zonofi/i18n';

export const useCustomerContact = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const contactsList = useAppSelector(getCustomerContactData);
  const dialCode = i18nService.getCurrentDialCode();

  const [customerContactDrawer, setCustomerContactDrawer] = useState({
    isOpen: false,
    status: 'new',
  });
  const [showDeletePopup, setShowDeletePopup] = useState({
    isOpen: false,
    index: 0,
  });

  const [deleteContactApi, deleteContactApiResult] =
    useLazyDeleteCustomerContactQuery();
  const deletedIdRef = useRef<string>('');

  const deleteContact = useCallback(
    async (id: string, isNew: boolean) => {
      if (isNew) {
        dispatch(removeCustomerContact(id));
        return;
      }
      deletedIdRef.current = id;
      deleteContactApi({
        id,
        params: { sellerWorkspaceId: workspaceId },
      });
    },
    [workspaceId, deleteContactApi]
  );

  useEffect(() => {
    if (!deleteContactApiResult?.isSuccess) return;
    dispatch(removeCustomerContact(deletedIdRef.current));
    deletedIdRef.current = '';
    toast.success('Removed successfully');
  }, [deleteContactApiResult?.isSuccess]);

  return {
    contactsList,
    customerContactDrawer,
    setCustomerContactDrawer,
    deleteContact,
    showDeletePopup,
    setShowDeletePopup,
    dialCode,
  };
};
