import {
  Attribute,
  getWorkspaceId,
  useAppSelector,
  useLazyFetchAllAttributesQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

export const useCustomerAttributesDrawer = () => {
  const [displayListDrawer, setDisplayListDrawer] = useState<boolean>(true);
  const [editDetails, setEditDetails] = useState<{
    id: string;
    type: 'create' | 'edit';
  }>({
    id: '',
    type: 'create',
  });
  const [toastObj, setToastObj] = useState<{
    displayToast: boolean;
    toastMessage: string;
  }>({ displayToast: false, toastMessage: '' });

  const onOpenAddNew = () => {
    setDisplayListDrawer(false);
    setEditDetails({
      id: '',
      type: 'create',
    });
  };

  const onCloseAddNew = () => {
    setDisplayListDrawer(true);
    setEditDetails({
      id: '',
      type: 'create',
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setToastObj({
        displayToast: false,
        toastMessage: '',
      });
    }, 5000);

    return () => clearTimeout(timer);
  }, [toastObj]);

  return {
    toastObj,
    setToastObj,
    onOpenAddNew,
    onCloseAddNew,
    editDetails,
    setEditDetails,
    displayListDrawer,
    setDisplayListDrawer,
  };
};
