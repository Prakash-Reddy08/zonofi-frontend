import React, { useState, useEffect, useReducer, useMemo } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { bankAccountsConfig } from '../config/bank-accounts-config';
import { upiIdsConfig } from '../config/upi-ids-config';
import { getDocumentAsync, SHARED_SVGS } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetBankAccountsQuery,
} from '@zonofi/seller-rtk-store';
import { BankDetails, UpiIds } from './interface';

interface BankDetailsState {
  isDropdownOpen: boolean;
  showToastMessage: boolean;
  toastMessage: string;
  addBankAccountDrawerOpen: boolean;
  addBankDetailsData: BankDetails;
  isAddBankAccountAllowed: boolean;
  addUpiIdDrawerOpen: boolean;
  addUpiIdsData: UpiIds;
  isAddUpiIdAllowed: boolean;
}

const addBankDetailsDataInitialState: BankDetails = {
  accountHolderName: '',
  accountNumber: '',
  ifscCode: '',
  bankName: '',
  isDefaultBankAccount: false,
};

const addUpiIdsDataInitialState: UpiIds = {
  qrCodeImage: null,
  beneficiary: '',
  isBeneficiaryVerified: false,
  isDefaultUpi: false,
};

const bankDetailsInitialState: BankDetailsState = {
  isDropdownOpen: false,
  showToastMessage: false,
  toastMessage: '',
  addBankAccountDrawerOpen: false,
  addBankDetailsData: addBankDetailsDataInitialState,
  isAddBankAccountAllowed: false,
  addUpiIdDrawerOpen: false,
  addUpiIdsData: addUpiIdsDataInitialState,
  isAddUpiIdAllowed: false,
};

type Action =
  | { type: 'TOGGLE_DROPDOWN' }
  | { type: 'SHOW_TOAST_MESSAGE'; payload: boolean }
  | { type: 'UPDATE_TOAST_MESSAGE'; payload: string }
  | { type: 'OPEN_BANK_DRAWER' }
  | { type: 'CLOSE_BANK_DRAWER' }
  | { type: 'UPDATE_BANK_DETAILS_DATA'; payload: Partial<BankDetails> }
  | { type: 'RESET_BANK_DETAILS_DATA' }
  | { type: 'OPEN_UPI_ID_DRAWER' }
  | { type: 'CLOSE_UPI_ID_DRAWER' }
  | { type: 'UPDATE_UPI_IDS_DATA'; payload: Partial<UpiIds> }
  | { type: 'RESET_UPI_IDS_DATA' }
  | { type: 'SET_IS_ADD_BANK_ACCOUNT_ALLOWED'; payload: boolean }
  | { type: 'SET_IS_ADD_UPI_ID_ALLOWED'; payload: boolean };

function reducer(state: BankDetailsState, action: Action): BankDetailsState {
  switch (action.type) {
    case 'TOGGLE_DROPDOWN':
      return { ...state, isDropdownOpen: !state.isDropdownOpen };
    case 'SHOW_TOAST_MESSAGE':
      return { ...state, showToastMessage: action.payload };
    case 'UPDATE_TOAST_MESSAGE':
      return { ...state, toastMessage: action.payload };
    case 'OPEN_BANK_DRAWER':
      return {
        ...state,
        addBankAccountDrawerOpen: true,
        isDropdownOpen: false,
      };
    case 'CLOSE_BANK_DRAWER':
      return {
        ...state,
        addBankAccountDrawerOpen: false,
        addBankDetailsData: bankDetailsInitialState.addBankDetailsData,
      };
    case 'UPDATE_BANK_DETAILS_DATA':
      return {
        ...state,
        addBankDetailsData: {
          ...state.addBankDetailsData,
          ...action.payload,
        },
      };
    case 'RESET_BANK_DETAILS_DATA':
      return {
        ...state,
        addBankDetailsData: bankDetailsInitialState.addBankDetailsData,
      };
    case 'SET_IS_ADD_BANK_ACCOUNT_ALLOWED':
      return {
        ...state,
        isAddBankAccountAllowed: action.payload,
      };
    case 'OPEN_UPI_ID_DRAWER':
      return {
        ...state,
        addUpiIdDrawerOpen: true,
      };
    case 'CLOSE_UPI_ID_DRAWER':
      return {
        ...state,
        addUpiIdDrawerOpen: false,
        addUpiIdsData: bankDetailsInitialState.addUpiIdsData,
      };
    case 'UPDATE_UPI_IDS_DATA':
      return {
        ...state,
        addUpiIdsData: {
          ...state.addUpiIdsData,
          ...action.payload,
        },
      };
    case 'RESET_UPI_IDS_DATA':
      return {
        ...state,
        addUpiIdsData: bankDetailsInitialState.addUpiIdsData,
      };
    case 'SET_IS_ADD_UPI_ID_ALLOWED':
      return {
        ...state,
        isAddUpiIdAllowed: action.payload,
      };
    default:
      return state;
  }
}

export const useBankDetailsScreen = () => {
  const [state, dispatch] = useReducer(reducer, bankDetailsInitialState);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [getBankDetails, bankDetails] = useLazyGetBankAccountsQuery();

  const bankAccountsTableColumns = useReactTableCell(bankAccountsConfig);

  const upiIdsTableColumns = useReactTableCell(upiIdsConfig);

  const getData = async () => {
    await getBankDetails({
      id: workspaceId,
      isUsedForCashBack: true,
    });
  };

  const onButtonClick = () => {
    dispatch({ type: 'TOGGLE_DROPDOWN' });
  };

  const onAddBankAccountClick = () => {
    dispatch({ type: 'OPEN_BANK_DRAWER' });
  };

  const onAddUpiIdClick = () => {
    dispatch({ type: 'OPEN_UPI_ID_DRAWER' });
  };

  const onCloseAddUpiId = () => {
    dispatch({ type: 'CLOSE_UPI_ID_DRAWER' });
  };

  const onCloseAddbankAccount = () => {
    dispatch({ type: 'CLOSE_BANK_DRAWER' });
  };

  const handleBankDetailsChange = (
    field: keyof BankDetails,
    value: string | boolean
  ) => {
    dispatch({ type: 'UPDATE_BANK_DETAILS_DATA', payload: { [field]: value } });
  };

  const handleUpiIdsChange = (field: keyof UpiIds, value: any) => {
    dispatch({ type: 'UPDATE_UPI_IDS_DATA', payload: { [field]: value } });
  };

  const onAddBankAccountDetails = () => {
    onCloseAddbankAccount();
    dispatch({ type: 'RESET_BANK_DETAILS_DATA' });
    dispatch({ type: 'SHOW_TOAST_MESSAGE', payload: true });
    dispatch({
      type: 'UPDATE_TOAST_MESSAGE',
      payload: 'Bank Account Added Successfully',
    });
  };

  const onAddUpiIdDetails = () => {
    onCloseAddUpiId();
    dispatch({ type: 'RESET_UPI_IDS_DATA' });
    dispatch({ type: 'SHOW_TOAST_MESSAGE', payload: true });
    dispatch({
      type: 'UPDATE_TOAST_MESSAGE',
      payload: 'UPI Id Added Successfully',
    });
  };

  const onQRCodeImageUpload = () => {
    getDocumentAsync({ type: 'image/*' }).then((result) => {
      if (result) {
        const file = result?.output?.[0]?.file;
        dispatch({
          type: 'UPDATE_UPI_IDS_DATA',
          payload: { qrCodeImage: file },
        });
      }
    });
  };

  const dropdownItems = useMemo(
    () => [
      {
        icon: SHARED_SVGS.BankAccount,
        text: 'Add Bank Account',
        onClick: onAddBankAccountClick,
      },
      {
        icon: SHARED_SVGS.Upi,
        text: 'Add UPI ID',
        onClick: onAddUpiIdClick,
      },
    ],
    []
  );

  useEffect(() => {
    if (workspaceId) {
      getData();
    }
  }, [workspaceId]);

  //useEffect to close the dropdown when clickedoutside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const dropdownElement = document.querySelector(
        '.bank-details-screen-header-components-right-dropdown'
      );
      const buttonElement = document.querySelector(
        '.bank-details-screen-header-components-right'
      );
      if (
        state.isDropdownOpen &&
        dropdownElement &&
        !dropdownElement.contains(event.target as Node) &&
        buttonElement &&
        !buttonElement.contains(event.target as Node)
      ) {
        dispatch({ type: 'TOGGLE_DROPDOWN' });
      }
    };

    if (state.isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [state.isDropdownOpen]);

  useEffect(() => {
    if (
      state.addBankDetailsData.accountHolderName.length > 0 &&
      state.addBankDetailsData.accountNumber.length > 0 &&
      state.addBankDetailsData.ifscCode.length > 0 &&
      state.addBankDetailsData.bankName.length > 0
    ) {
      dispatch({ type: 'SET_IS_ADD_BANK_ACCOUNT_ALLOWED', payload: true });
    } else {
      dispatch({ type: 'SET_IS_ADD_BANK_ACCOUNT_ALLOWED', payload: false });
    }
  }, [state.addBankDetailsData]);

  useEffect(() => {
    if (
      state.addUpiIdsData.beneficiary.length > 0 &&
      state.addUpiIdsData.qrCodeImage &&
      state.addUpiIdsData.isBeneficiaryVerified
    ) {
      dispatch({ type: 'SET_IS_ADD_UPI_ID_ALLOWED', payload: true });
    } else {
      dispatch({ type: 'SET_IS_ADD_UPI_ID_ALLOWED', payload: false });
    }
  }, [state.addUpiIdsData]);

  useEffect(() => {
    if (state.showToastMessage) {
      const timer = setTimeout(() => {
        dispatch({ type: 'SHOW_TOAST_MESSAGE', payload: false });
      }, 3000);

      return () => clearTimeout(timer);
    }
    return undefined;
  }, [state.showToastMessage]);

  const bankAccountsData = bankDetails?.data?.bankAccounts ?? [];

  return {
    getData,
    bankAccountsData,
    dropdownItems,
    onButtonClick,
    isDropdownOpen: state.isDropdownOpen,
    showToastMessage: state.showToastMessage,
    toastMessage: state.toastMessage,
    addBankAccountDrawerOpen: state.addBankAccountDrawerOpen,
    handleBankDetailsChange,
    onCloseAddbankAccount,
    isAddBankAccountAllowed: state.isAddBankAccountAllowed,
    onAddBankAccountDetails,
    addBankDetailsData: state.addBankDetailsData,
    onCloseAddUpiId,
    onAddUpiIdDetails,
    addUpiIdDrawerOpen: state.addUpiIdDrawerOpen,
    handleUpiIdsChange,
    isAddUpiIdAllowed: state.isAddUpiIdAllowed,
    onQRCodeImageUpload,
    addUpiIdsData: state.addUpiIdsData,
    bankAccountsTableColumns,
    upiIdsTableColumns,
  };
};
