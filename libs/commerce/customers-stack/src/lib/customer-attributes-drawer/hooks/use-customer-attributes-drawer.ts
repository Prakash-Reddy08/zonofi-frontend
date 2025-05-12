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

  return {
    onOpenAddNew,
    onCloseAddNew,
    editDetails,
    setEditDetails,
    displayListDrawer,
    setDisplayListDrawer,
  };
};
