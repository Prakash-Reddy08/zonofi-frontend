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
  getUserId,
  useLazyGetAllLocationsQuery,
  useLazyHealthApiQuery,
} from '@zonofi/seller-rtk-store';

export const useBankDetailsScreen = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const userId = useAppSelector(getUserId);
  const bankAccountsTableColumns = useReactTableCell(bankAccountsConfig);
  const upiIdsTableColumns = useReactTableCell(upiIdsConfig);

  const [getAccountsReq, getAccountsRes] = useGetAccountsMutation();
  const [deleteBankAccountReq, deleteBankAccountRes] =
    useLazyDeleteBankAccountQuery();
  const [deleteUpiIdReq, deleteUpiIdRes] = useLazyDeleteUpiIdQuery();
  const [cfaRequest, cfaResponse] = useLazyGetAllLocationsQuery();
  const [bankHealthReq, bankHealthRes] = useLazyHealthApiQuery();
  const [upiHealthReq, upiHealthRes] = useLazyHealthApiQuery();
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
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

  const onButtonClick = useCallback(() => {
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setEditDetails({
      id: '',
      editType: null,
    });
  };

  const getAccountsDetails = useCallback(() => {
    getAccountsReq({ params: { sellerWorkspaceId: workspaceId, workspaceId } });
    bankHealthReq({ params: { sellerWorkspaceId: workspaceId, mode: 'BANK' } });
    upiHealthReq({ params: { sellerWorkspaceId: workspaceId, mode: 'UPI' } });
    cfaRequest({ workspaceId: workspaceId });
  }, [getAccountsReq, cfaRequest, workspaceId]);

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
      setSuccessToast({
        toastMessage: 'UPI ID Deleted Successfully',
        isSuccess: true,
      });
    }
  }, [deleteUpiIdRes]);

  useEffect(() => {
    if (deleteBankAccountRes?.isSuccess) {
      getAccountsDetails();
      setSuccessToast({
        toastMessage: 'Bank Account Deleted Successfully',
        isSuccess: true,
      });
    }
  }, [deleteBankAccountRes]);

  useEffect(() => {
    getAccountsDetails();
  }, []);

  useEffect(() => {
    if (deleteBankAccountRes?.isSuccess) {
      setSuccessToast({
        toastMessage: 'Bank Account Deleted Successfully',
        isSuccess: true,
      });
    }
  }, [deleteBankAccountRes]);

  useEffect(() => {
    if (deleteUpiIdRes?.isSuccess) {
      setSuccessToast({
        toastMessage: 'UPI ID Deleted Successfully',
        isSuccess: true,
      });
    }
  }, [deleteUpiIdRes]);

  useEffect(() => {
    let timer;
    if (successToast.isSuccess) {
      timer = setTimeout(() => {
        setSuccessToast({ toastMessage: '', isSuccess: false });
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [successToast.isSuccess]);

  useEffect(() => {
    if (deleteBankAccountRes?.isSuccess) {
      setSuccessToast({
        toastMessage: 'Bank Account Deleted Successfully',
        isSuccess: true,
      });
    }
  }, [deleteBankAccountRes]);

  useEffect(() => {
    if (deleteUpiIdRes?.isSuccess) {
      setSuccessToast({
        toastMessage: 'UPI ID Deleted Successfully',
        isSuccess: true,
      });
    }
  }, [deleteUpiIdRes]);

  return {
    areAccountsBeingFetched: getAccountsRes?.isLoading,
    bankHealthMsg: {
      health: bankHealthRes?.data?.health,
      msg: bankHealthRes?.data?.msg,
    },
    upiHealthMsg: {
      health: upiHealthRes?.data?.health,
      msg: upiHealthRes?.data?.msg,
    },
    onButtonClick,
    isDrawerOpen,
    closeDrawer,
    getAccountsDetails,
    data: getAccountsRes?.data,
    cfaData: cfaResponse?.data?.cfas,
    onDeleteBankAccountClick,
    onDeleteUpiIdClick,
    bankAccountsTableColumns,
    upiIdsTableColumns,
    successToast,
    setSuccessToast,
    editDetails,
    setEditDetails,
    onEditClick,
    userId,
  };
};
