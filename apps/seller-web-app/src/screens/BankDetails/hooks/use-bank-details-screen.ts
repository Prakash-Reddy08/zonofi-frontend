import { useState, useEffect, useMemo, useCallback } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { bankAccountsConfig } from '../config/bank-accounts-config';
import { upiIdsConfig } from '../config/upi-ids-config';
import { getDocumentAsync, SHARED_SVGS } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useCreateBankAccountMutation,
  useCreateUpiIdMutation,
} from '@zonofi/seller-rtk-store';
import {
  BankDetails,
  UpiIds,
  BankDetailsState,
  AddBankDetailsErrors,
  AddUpiIdsErrors,
} from './interface';
import {
  bankAccountNumberValidate,
  bankIFSCValidate,
  ValidationResult,
} from '@zonofi/common';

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

const validationResultInitialState: ValidationResult = {
  error: '',
  success: true,
};

const addBankDetailsErrorsInitialState: AddBankDetailsErrors = {
  accountHolderName: validationResultInitialState,
  accountNumber: validationResultInitialState,
  ifscCode: validationResultInitialState,
  bankName: validationResultInitialState,
  isDefaultBankAccount: validationResultInitialState,
};

const addUpiIdsErrorsInitialState: AddUpiIdsErrors = {
  qrCodeImage: validationResultInitialState,
  beneficiary: validationResultInitialState,
};
const bankDetailsInitialState: BankDetailsState = {
  isDropdownOpen: false,
  showToastMessage: false,
  toastMessage: '',
  addBankAccountDrawerOpen: false,
  addBankDetailsData: addBankDetailsDataInitialState,
  addBankDetailsErrors: addBankDetailsErrorsInitialState,
  isAddBankAccountAllowed: false,
  addUpiIdDrawerOpen: false,
  addUpiIdsData: addUpiIdsDataInitialState,
  addUpiIdsErrors: addUpiIdsErrorsInitialState,
  isAddUpiIdAllowed: false,
  isAdditionSuccess: true,
};

export const useBankDetailsScreen = () => {
  const [bankDetailsState, setBankDetailsState] = useState<BankDetailsState>(
    bankDetailsInitialState
  );

  const bankAccountsTableColumns = useReactTableCell(bankAccountsConfig);

  const upiIdsTableColumns = useReactTableCell(upiIdsConfig);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [createBankAccountReq, createBankAccountRes] =
    useCreateBankAccountMutation();
  const [createUpiIdReq, createUpiIdRes] = useCreateUpiIdMutation();

  const onDetailsChange = useCallback(
    (field: keyof BankDetailsState, value: any) => {
      setBankDetailsState((prev) => {
        return { ...prev, [field]: value };
      });
    },
    []
  );

  const onButtonClick = useCallback(() => {
    setBankDetailsState((prev) => {
      return { ...prev, isDropdownOpen: !prev.isDropdownOpen };
    });
  }, []);

  const onAddBankAccountClick = useCallback(() => {
    onDetailsChange(
      'addBankAccountDrawerOpen',
      !bankDetailsState.addBankAccountDrawerOpen
    );
  }, [bankDetailsState.addBankAccountDrawerOpen, onDetailsChange]);

  const onAddUpiIdClick = useCallback(() => {
    onDetailsChange('addUpiIdDrawerOpen', !bankDetailsState.addUpiIdDrawerOpen);
  }, [bankDetailsState.addUpiIdDrawerOpen, onDetailsChange]);

  const onCloseAddUpiId = () => {
    onDetailsChange('addUpiIdDrawerOpen', false);
    onDetailsChange('addUpiIdsData', addUpiIdsDataInitialState);
  };

  const onCloseAddbankAccount = () => {
    onDetailsChange('addBankAccountDrawerOpen', false);
    onDetailsChange('addBankDetailsData', addBankDetailsDataInitialState);
  };

  const handleBankDetailsChange = (
    field: keyof BankDetails,
    value: string | boolean
  ) => {
    let validationResult: ValidationResult = {
      error: '',
      success: true,
    };
    const val = typeof value !== 'boolean' && value.toString().toUpperCase();
    switch (field) {
      case 'accountHolderName':
        validationResult = {
          error: 'No Account Found',
          success: false,
        };
        break;
      case 'accountNumber':
        validationResult = bankAccountNumberValidate(val);
        break;
      case 'ifscCode':
        validationResult = bankIFSCValidate(val);
        break;
      default:
        break;
    }
    setBankDetailsState((prev) => ({
      ...prev,
      addBankDetailsData: {
        ...prev.addBankDetailsData,
        [field]: value,
      },
      addBankDetailsErrors: {
        ...prev.addBankDetailsErrors,
        [field]: validationResult,
      },
    }));
  };

  const handleUpiIdsChange = (
    field: keyof UpiIds,
    value: File | string | boolean
  ) => {
    setBankDetailsState((prev) => ({
      ...prev,
      addUpiIdsData: {
        ...prev.addUpiIdsData,
        [field]: value,
      },
    }));
  };

  const onAddBankAccountDetails = () => {
    createBankAccountReq({
      body: {
        bankAccountId: '',
        accountNumber: bankDetailsState.addBankDetailsData.accountNumber,
        IFSCCode: bankDetailsState.addBankDetailsData.ifscCode,
        docs: '',
        isDefault: bankDetailsState.addBankDetailsData.isDefaultBankAccount,
        workspaceId: workspaceId,
      },
      workspaceId: workspaceId,
    });
    if (bankDetailsState.isAdditionSuccess) {
      onCloseAddbankAccount();
      setBankDetailsState((prev) => ({
        ...prev,
        addBankDetailsData: addBankDetailsDataInitialState,
        showToastMessage: true,
        toastMessage: 'Bank Account Added Successfully',
      }));
    } else {
      setBankDetailsState((prev) => ({
        ...prev,
        showToastMessage: true,
        toastMessage: 'Failed to Add Bank Account',
      }));
    }
  };

  const onAddUpiIdDetails = () => {
    // createUpiIdReq({
    //   body: {
    //     workspaceId: workspaceId,
    //     upiId: bankDetailsState.addUpiIdsData.beneficiary,
    //     isDefault: bankDetailsState.addUpiIdsData.isDefaultUpi,
    //     isVerified: bankDetailsState.addUpiIdsData.isBeneficiaryVerified,
    //   },
    //   workspaceId: workspaceId,
    // });
    if (bankDetailsState.isAdditionSuccess) {
      onCloseAddUpiId();
      setBankDetailsState((prev) => ({
        ...prev,
        addUpiIdsData: addUpiIdsDataInitialState,
        showToastMessage: true,
        toastMessage: 'Upi Id Added Successfully',
      }));
    } else {
      setBankDetailsState((prev) => ({
        ...prev,
        showToastMessage: true,
        toastMessage: 'Failed to Add Upi Id',
      }));
    }
  };

  const onQRCodeImageUpload = () => {
    getDocumentAsync({ type: 'image/*' }).then((result) => {
      if (result) {
        const file = result?.output?.[0]?.file;
        setBankDetailsState((prev) => ({
          ...prev,
          addUpiIdsData: {
            ...prev.addUpiIdsData,
            qrCodeImage: file,
          },
        }));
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
    [onAddBankAccountClick, onAddUpiIdClick]
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const dropdownElement = document.querySelector(
        '.bank-details-screen-header-components-right-dropdown'
      );
      const buttonElement = document.querySelector(
        '.bank-details-screen-header-components-right'
      );
      if (
        bankDetailsState.isDropdownOpen &&
        dropdownElement &&
        !dropdownElement.contains(event.target as Node) &&
        buttonElement &&
        !buttonElement.contains(event.target as Node)
      ) {
        setBankDetailsState((prev) => ({
          ...prev,
          isDropdownOpen: !bankDetailsState.isDropdownOpen,
        }));
      }
    };

    if (bankDetailsState.isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [bankDetailsState.isDropdownOpen]);

  useEffect(() => {
    setBankDetailsState((prev) => ({
      ...prev,
      isAddBankAccountAllowed:
        prev.addBankDetailsData.accountHolderName.length > 0 &&
        prev.addBankDetailsData.accountNumber.length > 0 &&
        prev.addBankDetailsData.ifscCode.length > 0 &&
        prev.addBankDetailsData.bankName.length > 0 &&
        prev.addBankDetailsErrors.accountNumber.success &&
        prev.addBankDetailsErrors.ifscCode.success,
      isAddUpiIdAllowed:
        prev.addUpiIdsData.beneficiary.length > 0 &&
        prev.addUpiIdsData.qrCodeImage &&
        prev.addUpiIdsData.isBeneficiaryVerified,
    }));
  }, [bankDetailsState.addBankDetailsData, bankDetailsState.addUpiIdsData]);

  useEffect(() => {
    if (createBankAccountRes.isSuccess) {
      setBankDetailsState((prev) => ({
        ...prev,
        isAdditionSuccess: true,
        showToastMessage: true,
        toastMessage: 'Bank Account Added Successfully',
      }));
    } else {
      setBankDetailsState((prev) => ({
        ...prev,
        isAdditionSuccess: true,
      }));
    }
  }, [createBankAccountRes]);

  useEffect(() => {
    if (createUpiIdRes.isSuccess) {
      setBankDetailsState((prev) => ({
        ...prev,
        isAdditionSuccess: true,
        showToastMessage: true,
        toastMessage: 'Upi Id Added Successfully',
      }));
    } else {
      setBankDetailsState((prev) => ({
        ...prev,
        isAdditionSuccess: true,
      }));
    }
  }, [createUpiIdRes]);

  useEffect(() => {
    if (bankDetailsState.showToastMessage) {
      const timer = setTimeout(() => {
        setBankDetailsState((prev) => ({
          ...prev,
          showToastMessage: false,
        }));
      }, 2000);

      return () => clearTimeout(timer);
    }
    return undefined;
  }, [bankDetailsState.showToastMessage]);

  return {
    dropdownItems,
    onButtonClick,
    isDropdownOpen: bankDetailsState.isDropdownOpen,
    showToastMessage: bankDetailsState.showToastMessage,
    isAdditionScuccess: bankDetailsState.isAdditionSuccess,
    toastMessage: bankDetailsState.toastMessage,
    addBankAccountDrawerOpen: bankDetailsState.addBankAccountDrawerOpen,
    handleBankDetailsChange,
    onCloseAddbankAccount,
    isAddBankAccountAllowed: bankDetailsState.isAddBankAccountAllowed,
    onAddBankAccountDetails,
    addBankDetailsData: bankDetailsState.addBankDetailsData,
    addBankDetailsErrors: bankDetailsState.addBankDetailsErrors,
    onCloseAddUpiId,
    onAddUpiIdDetails,
    addUpiIdDrawerOpen: bankDetailsState.addUpiIdDrawerOpen,
    handleUpiIdsChange,
    isAddUpiIdAllowed: bankDetailsState.isAddUpiIdAllowed,
    onQRCodeImageUpload,
    addUpiIdsData: bankDetailsState.addUpiIdsData,
    addUpiIdsErrors: bankDetailsState.addUpiIdsErrors,
    bankAccountsTableColumns,
    upiIdsTableColumns,
  };
};
