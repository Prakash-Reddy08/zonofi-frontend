import { useState, useEffect, useCallback } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { bankAccountsConfig } from '../config/bank-accounts-config';
import { upiIdsConfig } from '../config/upi-ids-config';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyDeleteBankAccountQuery,
  useLazyDeleteUpiIdQuery,
  useLazyGetAccountsQuery,
  useLazyGetOneAccountQuery,
} from '@zonofi/seller-rtk-store';
import { BankAccountsEditDetails, UpiIdEditingDetails } from './interface';

const BankAccountsEditDetailsInitialState: BankAccountsEditDetails = {
  accountHolderName: '',
  accountNumber: '',
  ifscCode: '',
  bankName: '',
  // isDefaultBankAccount: false,
  cfa: 'ALL',
  notificationType: null,
};

const UpiIdsEditDetailsInitialState: UpiIdEditingDetails = {
  upiId: '',
  phoneNumber: '',
  upiHolderName: '',
  // isDefaultUpi: false,
};

export const useBankDetailsScreen = () => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const bankAccountsTableColumns = useReactTableCell(bankAccountsConfig);
  const upiIdsTableColumns = useReactTableCell(upiIdsConfig);

  const [getAccountsReq, getAccountsRes] = useLazyGetAccountsQuery();
  const [getOneAccountReq, getOneAccountRes] = useLazyGetOneAccountQuery();
  const [deleteBankAccountReq, deleteBankAccountRes] =
    useLazyDeleteBankAccountQuery();
  const [deleteUpiIdReq, deleteUpiIdRes] = useLazyDeleteUpiIdQuery();
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isEditingDetails, setIsEditingDetails] = useState<boolean>(false);
  const [editId, setEditId] = useState<string>('');
  const [isBankAccountEdit, setIsBankAccountEdit] = useState<boolean>(false);
  const [isUpiIdEdit, setIsUpiIdEdit] = useState<boolean>(false);
  const [bankAccountsEditDetails, setBankAccountEditDetails] =
    useState<BankAccountsEditDetails>(BankAccountsEditDetailsInitialState);
  const [upiIdEditingDetails, setUpiIdEditingDetails] =
    useState<UpiIdEditingDetails>(UpiIdsEditDetailsInitialState);
  const [areAccountsBeingFetched, setAreAccountsBeingFetched] =
    useState<boolean>(false);

  const onButtonClick = useCallback(() => {
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setIsEditingDetails(false);
    setIsBankAccountEdit(false);
    setIsUpiIdEdit(false);
    setBankAccountEditDetails(BankAccountsEditDetailsInitialState);
    setUpiIdEditingDetails(UpiIdsEditDetailsInitialState);
  };

  const getAccountsDetails = useCallback(() => {
    getAccountsReq({ params: { sellerWorkspaceId: workspaceId } });
  }, [getAccountsReq, workspaceId]);

  const onBankAccountEditClick = (id: string) => {
    getOneAccountReq({
      params: {
        sellerWorkspaceId: workspaceId,
        id: id,
      },
    });
    setIsBankAccountEdit(true);
    setIsUpiIdEdit(false);
    setEditId(id);
  };

  const onUpiIdEditClick = async (id: string) => {
    getOneAccountReq({
      params: {
        sellerWorkspaceId: workspaceId,
        id: id,
      },
    });
    setIsBankAccountEdit(false);
    setIsUpiIdEdit(true);
    setEditId(id);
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
  }, []);

  useEffect(() => {
    if (getOneAccountRes?.isSuccess) {
      setBankAccountEditDetails({
        accountHolderName: getOneAccountRes?.data?.accountHolderName || '',
        accountNumber: getOneAccountRes?.data?.accountNumber || '',
        ifscCode: getOneAccountRes?.data?.IFSCCode || '',
        bankName: getOneAccountRes?.data?.bankName || '',
        // isDefaultBankAccount: getOneAccountRes?.data?.isDefault || false,
        cfa: getOneAccountRes?.data?.cfa,
        notificationType: getOneAccountRes?.data?.notificationType,
      });

      setUpiIdEditingDetails({
        upiId: getOneAccountRes?.data?.upiId || '',
        phoneNumber: getOneAccountRes?.data?.mobileNo || '',
        upiHolderName: getOneAccountRes?.data?.upiAccountHolderName || '',
        // isDefaultUpi: getOneAccountRes?.data?.isDefault || false,
      });
      console.log('drawer open');
      setIsEditingDetails(true);
      setIsDrawerOpen(true);
    }
  }, [getOneAccountRes]);

  return {
    areAccountsBeingFetched: getAccountsRes?.isLoading,
    onButtonClick,
    isEditingDetails,
    isBankAccountEdit,
    isUpiIdEdit,
    editId,
    isDrawerOpen,
    closeDrawer,
    getAccountsDetails,
    data: getAccountsRes?.data,
    upiIdsData: getAccountsRes?.data?.upiAccounts,
    bankAccountsEditDetails,
    upiIdEditingDetails,
    onBankAccountEditClick,
    onUpiIdEditClick,
    onDeleteBankAccountClick,
    onDeleteUpiIdClick,
    bankAccountsTableColumns,
    upiIdsTableColumns,
  };
};
