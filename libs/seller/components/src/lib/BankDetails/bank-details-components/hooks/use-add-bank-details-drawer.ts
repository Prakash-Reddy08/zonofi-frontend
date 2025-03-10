import {
  getWorkspaceId,
  useAppSelector,
  useCreateBankAccountMutation,
  useCreateUpiIdMutation,
} from '@zonofi/seller-rtk-store';
import {
  AddBankDetailsErrors,
  AddUpiIdsErrors,
  BankDetails,
  BankDetailsState,
  UpiIds,
  ValidationResult,
} from '../common/interface';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getDocumentAsync, SHARED_SVGS } from '@zonofi/shared';
import { bankAccountNumberValidate, bankIFSCValidate } from '@zonofi/common';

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
  upiId: '',
  upiHolderName: '',
  phoneNumber: '',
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
  confirmAccountNumber: validationResultInitialState,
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
  isEditingDetails: false,
  addBankDetailsDrawerOpen: false,
  addBankAccountDrawerOpen: true,
  addBankDetailsData: addBankDetailsDataInitialState,
  addBankDetailsErrors: addBankDetailsErrorsInitialState,
  isAddBankAccountAllowed: false,
  addUpiIdDrawerOpen: false,
  addUpiIdsData: addUpiIdsDataInitialState,
  addUpiIdsErrors: addUpiIdsErrorsInitialState,
  isAddUpiIdAllowed: false,
  isAdditionSuccess: true,
};

export const useAddBankDetailsDrawer = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [createBankAccountReq, createBankAccountRes] =
    useCreateBankAccountMutation();
  const [createUpiIdReq, createUpiIdRes] = useCreateUpiIdMutation();

  const [bankDetailsState, setBankDetailsState] = useState<BankDetailsState>(
    bankDetailsInitialState
  );

  const onDetailsChange = useCallback(
    (updates: Partial<BankDetailsState>) => {
      setBankDetailsState((prev) => ({
        ...prev,
        ...updates,
      }));
    },
    [setBankDetailsState]
  );

  const onDropdownClick = () => {
    setBankDetailsState((prev) => {
      return {
        ...prev,
        isDropdownOpen: !bankDetailsState.isDropdownOpen,
      };
    });
    console.log('isDropdownOpen: ', bankDetailsState.isDropdownOpen);
  };

  const onAddBankAccountClick = useCallback(() => {
    onDetailsChange({
      addBankAccountDrawerOpen: true,
      addUpiIdDrawerOpen: false,
      isDropdownOpen: false,
    });
  }, [onDetailsChange]);

  const onAddUpiIdClick = useCallback(() => {
    onDetailsChange({
      addUpiIdDrawerOpen: true,
      addBankAccountDrawerOpen: false,
      isDropdownOpen: false,
    });
  }, [onDetailsChange]);

  const onCloseAddBankDetailsDrawer = useCallback(() => {
    onDetailsChange({
      addBankDetailsDrawerOpen: false,
      addBankAccountDrawerOpen: true,
      addUpiIdDrawerOpen: false,
      addBankDetailsData: addBankDetailsDataInitialState,
      addUpiIdsData: addUpiIdsDataInitialState,
    });
  }, [onDetailsChange]);

  const handleBankDetailsChange = (
    field: keyof AddBankDetailsErrors,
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
      case 'confirmAccountNumber':
        validationResult = {
          error: 'Account Number is not matching',
          success: bankDetailsState.addBankDetailsData.accountNumber === val,
        };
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

  const onAddBankDetails = () => {
    bankDetailsState.addBankAccountDrawerOpen &&
      createBankAccountReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          accountHolderName:
            bankDetailsState.addBankDetailsData.accountHolderName,
          accountNumber: bankDetailsState.addBankDetailsData.accountNumber,
          IFSCCode: bankDetailsState.addBankDetailsData.ifscCode,
          isDefault: bankDetailsState.addBankDetailsData.isDefaultBankAccount,
          bankName: bankDetailsState.addBankDetailsData.bankName,
          workspaceId: workspaceId,
        },
      });
    bankDetailsState.addUpiIdDrawerOpen &&
      createUpiIdReq({
        body: {
          workspaceId: workspaceId,
          upiId: bankDetailsState.addUpiIdsData.upiId,
          mobileNo: bankDetailsState.addUpiIdsData.phoneNumber,
          upiAccountHolderName: bankDetailsState.addUpiIdsData.upiHolderName,
          isDefault: bankDetailsState.addUpiIdsData.isDefaultUpi,
          isVerified: bankDetailsState.addUpiIdsData.isBeneficiaryVerified,
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    onCloseAddBankDetailsDrawer();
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
    setBankDetailsState((prev) => {
      const { addBankDetailsData, addBankDetailsErrors, addUpiIdsData } = prev;

      return {
        ...prev,
        isAddBankAccountAllowed:
          Boolean(addBankDetailsData.accountHolderName?.trim()) &&
          Boolean(addBankDetailsData.accountNumber?.trim()) &&
          Boolean(addBankDetailsData.ifscCode?.trim()) &&
          Boolean(addBankDetailsData.bankName?.trim()) &&
          addBankDetailsErrors.accountNumber.success &&
          addBankDetailsErrors.ifscCode.success,

        isAddUpiIdAllowed:
          Boolean(addUpiIdsData.upiId?.trim()) &&
          Boolean(addUpiIdsData.upiHolderName?.trim()) &&
          Boolean(addUpiIdsData.phoneNumber?.trim()),
      };
    });
  }, [
    bankDetailsState.addBankDetailsData.accountHolderName,
    bankDetailsState.addBankDetailsData.accountNumber,
    bankDetailsState.addBankDetailsData.ifscCode,
    bankDetailsState.addBankDetailsData.bankName,
    bankDetailsState.addBankDetailsErrors.accountNumber.success,
    bankDetailsState.addBankDetailsErrors.ifscCode.success,
    bankDetailsState.addUpiIdsData.qrCodeImage,
    bankDetailsState.addUpiIdsData.upiId,
    bankDetailsState.addUpiIdsData.upiHolderName,
    bankDetailsState.addUpiIdsData.phoneNumber,
  ]);

  useEffect(() => {
    if (!createBankAccountRes?.isLoading && !createUpiIdRes?.isLoading) {
      console.log(
        'loading state: ',
        createBankAccountRes?.isLoading,
        createUpiIdRes?.isLoading
      );

      onCloseAddBankDetailsDrawer();
    }
  }, [
    createBankAccountRes?.isLoading,
    createUpiIdRes?.isLoading,
    onCloseAddBankDetailsDrawer,
  ]);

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
    onDropdownClick,
    isDropdownOpen: bankDetailsState.isDropdownOpen,
    showToastMessage: bankDetailsState.showToastMessage,
    isAdditionScuccess: bankDetailsState.isAdditionSuccess,
    toastMessage: bankDetailsState.toastMessage,
    addBankDetailsDrawerOpen: bankDetailsState.addBankDetailsDrawerOpen,
    addBankAccountDrawerOpen: bankDetailsState.addBankAccountDrawerOpen,
    handleBankDetailsChange,
    onCloseAddBankDetailsDrawer,
    isAddBankDetailsAllowed:
      bankDetailsState.isAddBankAccountAllowed ||
      bankDetailsState.isAddUpiIdAllowed,
    onAddBankDetails,
    addBankDetailsData: bankDetailsState.addBankDetailsData,
    addBankDetailsErrors: bankDetailsState.addBankDetailsErrors,
    addUpiIdDrawerOpen: bankDetailsState.addUpiIdDrawerOpen,
    handleUpiIdsChange,
    onQRCodeImageUpload,
    addUpiIdsData: bankDetailsState.addUpiIdsData,
    addUpiIdsErrors: bankDetailsState.addUpiIdsErrors,
  };
};
