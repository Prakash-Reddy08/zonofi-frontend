import { useState, useEffect, useCallback } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { bankAccountsConfig } from '../config/bank-accounts-config';
import { upiIdsConfig } from '../config/upi-ids-config';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyDeleteBankAccountQuery,
  useLazyDeleteUpiIdQuery,
  useGetAccountsMutation,
  useLazyGetUserV2Query,
} from '@zonofi/seller-rtk-store';

export const useBankDetailsScreen = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const bankAccountsTableColumns = useReactTableCell(bankAccountsConfig);
  const upiIdsTableColumns = useReactTableCell(upiIdsConfig);

  const [getUserReq, getUserRes] = useLazyGetUserV2Query();
  const [getAccountsReq, getAccountsRes] = useGetAccountsMutation();
  const [deleteBankAccountReq, deleteBankAccountRes] =
    useLazyDeleteBankAccountQuery();
  const [deleteUpiIdReq, deleteUpiIdRes] = useLazyDeleteUpiIdQuery();
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isEditingDetails, setIsEditingDetails] = useState<boolean>(false);
  const [editId, setEditId] = useState<string>('');
  const [successToast, setSuccessToast] = useState<{
    toastMessage: string;
    isSuccess: boolean;
  }>({
    toastMessage: '',
    isSuccess: false,
  });
  const [editDetails, setEditDetails] = useState<{
    id: string;
    editType: 'bankAccount' | 'upiId';
  }>({
    id: '',
    editType: 'bankAccount',
  });
  const [companyName, setCompanyName] = useState<string>('');

  const onButtonClick = useCallback(() => {
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setIsEditingDetails(false);
  };

  const getAccountsDetails = useCallback(() => {
    getAccountsReq({ params: { sellerWorkspaceId: workspaceId, workspaceId } });
  }, [getAccountsReq, workspaceId]);

  const onEditClick = (id: string, editType: 'bankAccount' | 'upiId') => {
    setEditDetails({
      id: id,
      editType: editType,
    });
    setIsDrawerOpen(true);
  };

  const onDeleteBankAccountClick = (id: string) => {
    deleteBankAccountReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      id: id,
    });
  };

  const onDeleteUpiIdClick = (id: string) => {
    deleteUpiIdReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      id: id,
    });
  };

  useEffect(() => {
    if (deleteUpiIdRes?.isSuccess) {
      getAccountsDetails();
    }
  }, [deleteUpiIdRes]);

  useEffect(() => {
    if (deleteBankAccountRes?.isSuccess) {
      getAccountsDetails();
    }
  }, [deleteBankAccountRes]);

  useEffect(() => {
    getAccountsDetails();
    getUserReq({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    if (getUserRes?.isSuccess) {
      setCompanyName(getUserRes?.data?.firstName);
    }
  }, [getUserRes]);

  return {
    areAccountsBeingFetched: getAccountsRes?.isLoading,
    companyName,
    onButtonClick,
    isEditingDetails,
    editId,
    setEditId,
    isDrawerOpen,
    closeDrawer,
    getAccountsDetails,
    data: getAccountsRes?.data,
    onDeleteBankAccountClick,
    onDeleteUpiIdClick,
    bankAccountsTableColumns,
    upiIdsTableColumns,
    successToast,
    setSuccessToast,
    editDetails,
    setEditDetails,
    onEditClick,
  };
};
