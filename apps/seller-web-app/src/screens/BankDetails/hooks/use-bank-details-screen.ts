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
  useLazyDeleteBankAccountQuery,
  useLazyDeleteUpiIdQuery,
  useLazyGetAccountsQuery,
} from '@zonofi/seller-rtk-store';
import {
  BankDetails,
  UpiIds,
  BankDetailsState,
  AddBankDetailsErrors,
  AddUpiIdsErrors,
  AccountsData,
  BankAccountsData,
  UpiIdsData,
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

export const useBankDetailsScreen = () => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const bankAccountsTableColumns = useReactTableCell(bankAccountsConfig);
  const upiIdsTableColumns = useReactTableCell(upiIdsConfig);

  const [createBankAccountReq, createBankAccountRes] =
    useCreateBankAccountMutation();
  const [createUpiIdReq, createUpiIdRes] = useCreateUpiIdMutation();
  const [getAccountsReq, getAccountsRes] = useLazyGetAccountsQuery();
  const [deleteBankAccountReq, deleteBankAccountRes] =
    useLazyDeleteBankAccountQuery();
  const [deleteUpiIdReq, deleteUpiIdRes] = useLazyDeleteUpiIdQuery();
  const [BankAccountsData, setBankAccountsData] = useState<BankAccountsData[]>(
    []
  );
  const [UpiIdsData, setUpiIdsData] = useState<UpiIdsData[]>([]);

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

  const onButtonClick = useCallback(() => {
    setBankDetailsState((prev) => {
      return {
        ...prev,
        addBankDetailsDrawerOpen: !prev.addBankDetailsDrawerOpen,
      };
    });
  }, []);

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

  // const onCloseAddUpiId = () => {
  //   onDetailsChange('addUpiIdDrawerOpen', false);
  //   onDetailsChange('addUpiIdsData', addUpiIdsDataInitialState);
  // };

  // const onCloseAddbankAccount = () => {
  //   onDetailsChange('addBankAccountDrawerOpen', false);
  //   onDetailsChange('addBankDetailsData', addBankDetailsDataInitialState);
  // };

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

  // const onAddBankAccountDetails = () => {
  //   createBankAccountReq({
  //     params: {
  //       sellerWorkspaceId: workspaceId,
  //     },
  //     body: {
  //       accountNumber: bankDetailsState.addBankDetailsData.accountNumber,
  //       IFSCCode: bankDetailsState.addBankDetailsData.ifscCode,
  //       accountHolderName:
  //         bankDetailsState.addBankDetailsData.accountHolderName,
  //       isDefault: bankDetailsState.addBankDetailsData.isDefaultBankAccount,
  //       bankName: bankDetailsState.addBankDetailsData.bankName,
  //       workspaceId: workspaceId,
  //     },
  //   });
  //   if (bankDetailsState.isAdditionSuccess) {
  //     onCloseAddbankAccount();
  //     setBankDetailsState((prev) => ({
  //       ...prev,
  //       addBankDetailsData: addBankDetailsDataInitialState,
  //       showToastMessage: true,
  //       toastMessage: 'Bank Account Added Successfully',
  //     }));
  //   } else {
  //     setBankDetailsState((prev) => ({
  //       ...prev,
  //       showToastMessage: true,
  //       toastMessage: 'Failed to Add Bank Account',
  //     }));
  //   }
  // };

  // const onAddUpiIdDetails = () => {
  //   createUpiIdReq({
  //     body: {
  //       workspaceId: workspaceId,
  //       upiId: bankDetailsState.addUpiIdsData.beneficiary,
  //       isDefault: bankDetailsState.addUpiIdsData.isDefaultUpi,
  //       isVerified: bankDetailsState.addUpiIdsData.isBeneficiaryVerified,
  //     },
  //     params: {
  //       sellerWorkspaceId: workspaceId,
  //     },
  //   });
  //   if (bankDetailsState.isAdditionSuccess) {
  //     onCloseAddUpiId();
  //     setBankDetailsState((prev) => ({
  //       ...prev,
  //       addUpiIdsData: addUpiIdsDataInitialState,
  //       showToastMessage: true,
  //       toastMessage: 'Upi Id Added Successfully',
  //     }));
  //   } else {
  //     setBankDetailsState((prev) => ({
  //       ...prev,
  //       showToastMessage: true,
  //       toastMessage: 'Failed to Add Upi Id',
  //     }));
  //   }
  // };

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

  const onEditClick = (id: string) => {
    const bankAccount = getAccountsRes?.data?.bankAccounts?.find(
      (account) => account.id === id
    );
    const upiAccount = getAccountsRes?.data?.upiAccounts?.find(
      (account) => account.id === id
    );
    const account = bankAccount ?? upiAccount;
    let bankAccountDetails = addBankDetailsDataInitialState;
    let upiIdDetails = addUpiIdsDataInitialState;
    let isBankAccount = false;
    let isUpiId = false;
    if (bankAccount) {
      isBankAccount = true;
      bankAccountDetails = {
        accountHolderName: account?.accountHolderName,
        accountNumber: account?.accountNumber,
        ifscCode: account?.IFSCCode,
        bankName: account?.bankName,
        isDefaultBankAccount: account?.isDefaultBankAccount,
      };
      onDetailsChange({
        addBankAccountDrawerOpen: true,
        addUpiIdDrawerOpen: false,
      });
    }
    if (upiAccount) {
      isUpiId = true;
      upiIdDetails = {
        qrCodeImage: account?.qrCodeImage,
        phoneNumber: account?.mobileNo,
        upiHolderName: account?.upiHolderName,
        upiId: account?.upiId,
        isDefaultUpi: false,
      };
      onDetailsChange({
        addUpiIdDrawerOpen: true,
        addBankAccountDrawerOpen: false,
      });
    }

    console.log('bankAccountsDetails: ', bankAccountDetails);
    console.log('upiIdDetails', upiIdDetails);

    onDetailsChange({
      addBankDetailsDrawerOpen: true,
      addBankAccountDrawerOpen: isBankAccount,
      addUpiIdDrawerOpen: isUpiId,
      isEditingDetails: true,
      addBankDetailsData: bankAccountDetails,
      addUpiIdsData: upiIdDetails,
    });
  };

  const onDeleteClick = (id: string) => {
    deleteBankAccountReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      id: id,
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
    setBankAccountsData(getAccountsRes?.data?.bankAccounts);
    setUpiIdsData(getAccountsRes?.data?.upiAccounts);
  }, [getAccountsRes, deleteBankAccountRes]);

  useEffect(() => {
    getAccountsReq({ params: { sellerWorkspaceId: workspaceId } });
  }, [getAccountsReq, workspaceId]);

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
    console.log('bankDetailsState: ', bankDetailsState);
  }, [bankDetailsState]);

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
    onButtonClick,
    onEditClick,
    onDeleteClick,
    onDropdownClick,
    isDropdownOpen: bankDetailsState.isDropdownOpen,
    showToastMessage: bankDetailsState.showToastMessage,
    isAdditionScuccess: bankDetailsState.isAdditionSuccess,
    toastMessage: bankDetailsState.toastMessage,
    data: getAccountsRes?.data,
    upiIdsData: getAccountsRes?.data?.upiAccounts,
    addBankDetailsDrawerOpen: bankDetailsState.addBankDetailsDrawerOpen,
    addBankAccountDrawerOpen: bankDetailsState.addBankAccountDrawerOpen,
    handleBankDetailsChange,
    // onCloseAddbankAccount,
    onCloseAddBankDetailsDrawer,
    // isAddBankAccountAllowed: bankDetailsState.isAddBankAccountAllowed,
    isAddBankDetailsAllowed:
      bankDetailsState.isAddBankAccountAllowed ||
      bankDetailsState.isAddUpiIdAllowed,
    // onAddBankAccountDetails,
    onAddBankDetails,
    addBankDetailsData: bankDetailsState.addBankDetailsData,
    addBankDetailsErrors: bankDetailsState.addBankDetailsErrors,
    // onCloseAddUpiId,
    // onAddUpiIdDetails,
    addUpiIdDrawerOpen: bankDetailsState.addUpiIdDrawerOpen,
    handleUpiIdsChange,
    // isAddUpiIdAllowed: bankDetailsState.isAddUpiIdAllowed,
    onQRCodeImageUpload,
    addUpiIdsData: bankDetailsState.addUpiIdsData,
    addUpiIdsErrors: bankDetailsState.addUpiIdsErrors,
    bankAccountsTableColumns,
    upiIdsTableColumns,
  };
};
