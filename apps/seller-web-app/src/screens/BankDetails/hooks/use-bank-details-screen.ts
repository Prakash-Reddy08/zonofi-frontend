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
  isDefaultBankAccount: false,
};

const UpiIdsEditDetailsInitialState: UpiIdEditingDetails = {
  upiId: '',
  phoneNumber: '',
  upiHolderName: '',
  isDefaultUpi: false,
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

  const onBankAccountEditClick = async (id: string) => {
    try {
      const response = await getOneAccountReq({
        params: {
          sellerWorkspaceId: workspaceId,
          id: id,
        },
      }).unwrap(); // unwrap() resolves the promise immediately

      setBankAccountEditDetails({
        accountHolderName: response?.accountHolderName || '',
        accountNumber: response?.accountNumber || '',
        ifscCode: response?.IFSCCode || '',
        bankName: response?.bankName || '',
        isDefaultBankAccount: response?.isDefault || false,
      });
      setIsEditingDetails(true);
      setIsDrawerOpen(true);
      setIsBankAccountEdit(true);
      setIsUpiIdEdit(false);
      setEditId(id);
    } catch (error) {
      console.error('Failed to fetch bank account details', error);
    }
  };

  const onUpiIdEditClick = async (id: string) => {
    try {
      const response = await getOneAccountReq({
        params: {
          sellerWorkspaceId: workspaceId,
          id: id,
        },
      }).unwrap(); // unwrap() resolves the promise immediately

      setUpiIdEditingDetails({
        upiId: response?.upiId || '',
        phoneNumber: response?.mobileNo || '',
        upiHolderName: response?.upiAccountHolderName || '',
        isDefaultUpi: response?.isDefault || false,
      });
      setIsEditingDetails(true);
      setIsDrawerOpen(true);
      setIsBankAccountEdit(false);
      setIsUpiIdEdit(true);
      setEditId(id);
    } catch (error) {
      console.error('Failed to fetch UPI ID details', error);
    }
  };

  const onDeleteBankAccountClick = (id: string) => {
    deleteBankAccountReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      id: id,
    });
    getAccountsDetails();
  };

  const onDeleteUpiIdClick = (id: string) => {
    deleteUpiIdReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      id: id,
    });
    getAccountsDetails();
  };

  useEffect(() => {
    getAccountsDetails();
  }, [getAccountsDetails]);

  useEffect(() => {
    setBankAccountEditDetails({
      accountHolderName: getOneAccountRes?.data?.accountHolderName || '',
      accountNumber: getOneAccountRes?.data?.accountNumber || '',
      ifscCode: getOneAccountRes?.data?.IFSCCode || '',
      bankName: getOneAccountRes?.data?.bankName || '',
      isDefaultBankAccount: getOneAccountRes?.data?.isDefault || false,
    });

    setUpiIdEditingDetails({
      upiId: getOneAccountRes?.data?.upiId || '',
      phoneNumber: getOneAccountRes?.data?.mobileNo || '',
      upiHolderName: getOneAccountRes?.data?.upiAccountHolderName || '',
      isDefaultUpi: getOneAccountRes?.data?.isDefault || false,
    });
  }, [getOneAccountRes]);

  return {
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
