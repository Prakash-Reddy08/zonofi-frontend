import {
  getWorkspaceId,
  useAppSelector,
  useCreateBankAccountMutation,
  useCreateUpiIdMutation,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import {
  AddBankDetailsErrors,
  AddUpiIdsErrors,
  BankDetails,
  BankDetailsState,
  CFAOption,
  UpiIds,
  ValidationResult,
} from '../common/interface';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getDocumentAsync, SHARED_SVGS } from '@zonofi/shared';
import { bankAccountNumberValidate, bankIFSCValidate } from '@zonofi/common';

const addBankDetailsDataInitialState: BankDetails = {
  accountHolderName: '',
  accountNumber: '',
  confirmAccountNumber: '',
  ifscCode: '',
  bankName: '',
  isDefaultBankAccount: false,
};

const addUpiIdsDataInitialState: UpiIds = {
  qrCodeImage: null,
  upiId: '',
  upiHolderName: '',
  phoneNumber: '',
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
};

const bankDetailsInitialState: BankDetailsState = {
  isDropdownOpen: false,
  showToastMessage: false,
  toastMessage: '',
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

interface useAddBankDetailsDrawerProps {
  isEditingDetails: boolean;
  isBankAccountEdit: boolean;
  isUpiIdEdit: boolean;
  bankAccountsEditDetails: any;
  upiIdEditingDetails: any;
  editId: string;
}

export const useAddBankDetailsDrawer = ({
  isEditingDetails,
  isBankAccountEdit,
  isUpiIdEdit,
  bankAccountsEditDetails,
  upiIdEditingDetails,
  editId,
}: useAddBankDetailsDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [createBankAccountReq, createBankAccountRes] =
    useCreateBankAccountMutation();
  const [createUpiIdReq, createUpiIdRes] = useCreateUpiIdMutation();
  const [cfaRequest, cfaResponse] = useLazyGetAllLocationsQuery();

  const [bankDetailsState, setBankDetailsState] = useState<BankDetailsState>(
    bankDetailsInitialState
  );
  const [cfaOptions, setCfaOptions] = useState<CFAOption[]>([]);
  const [selectedCfaOptions, setSelectedCfaOptions] = useState<CFAOption[]>([]);
  const [selectedItem, setSelectedItem] = useState<string>('Add Bank Account');
  const [isPaymentAdviseChecked, setIsPaymentAdviseChecked] =
    useState<boolean>(false);
  const [isPaymentRemindersChecked, setIsPaymentRemindersChecked] =
    useState<boolean>(false);

  const resetState = () => {
    setBankDetailsState(bankDetailsInitialState);
  };

  const paymentAdviseClick = () => {
    setIsPaymentAdviseChecked(!isPaymentAdviseChecked);
  };

  const paymentReminderClick = () => {
    setIsPaymentRemindersChecked(!isPaymentRemindersChecked);
  };

  const onDetailsChange = useCallback(
    (updates: Partial<BankDetailsState>) => {
      setBankDetailsState((prev) => ({
        ...prev,
        ...updates,
      }));
    },
    [setBankDetailsState]
  );

  const getCFAList = useCallback(() => {
    cfaRequest({ workspaceId: workspaceId });
  }, [workspaceId, cfaRequest]);

  const onDropdownClick = () => {
    setBankDetailsState((prev) => {
      return {
        ...prev,
        isDropdownOpen: !bankDetailsState.isDropdownOpen,
      };
    });
  };

  const onAddBankAccountClick = useCallback(() => {
    onDetailsChange({
      addBankAccountDrawerOpen: true,
      addUpiIdDrawerOpen: false,
      isDropdownOpen: false,
    });
    setSelectedItem('Add Bank Account');
  }, [onDetailsChange]);

  const onAddUpiIdClick = useCallback(() => {
    onDetailsChange({
      addUpiIdDrawerOpen: true,
      addBankAccountDrawerOpen: false,
      isDropdownOpen: false,
    });
    setSelectedItem('Add UPI Id');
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
    value: any
  ) => {
    let validationResult: ValidationResult = { error: '', success: true };
    const val = value;
    switch (field) {
      case 'accountHolderName':
        // if (!val) {
        validationResult = {
          error: 'Account Holder Name Required',
          success: val.length > 0,
        };
        // }
        break;
      case 'accountNumber':
        validationResult = {
          error: 'Account Number Required',
          success: val.length > 0,
        };
        break;
      case 'confirmAccountNumber':
        validationResult = {
          error: 'Account Number is not matching',
          success:
            val.length > 0 &&
            val === bankDetailsState.addBankDetailsData.accountNumber,
        };
        break;
      case 'ifscCode':
        validationResult = {
          error: 'IFSC Code required',
          success: val.length > 0,
        };
        break;
      case 'bankName':
        validationResult = {
          error: 'Bank Name Required',
          success: val.length > 0,
        };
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

  const onAddBankDetails = async () => {
    let hasErrors = false;
    Object.entries(bankDetailsState.addBankDetailsData).forEach(
      ([key, value]) => {
        let validationResult: ValidationResult = { error: '', success: true };
        const val = value;

        switch (key) {
          case 'accountHolderName':
            validationResult = {
              error: 'Account Holder Name Required',
              success: val.length > 0,
            };
            break;
          case 'accountNumber':
            validationResult = {
              error: 'Account Number Required',
              success: val.length > 0,
            };
            break;
          case 'confirmAccountNumber':
            validationResult = {
              error: 'Account Number is not matching',
              success:
                val.length > 0 &&
                val === bankDetailsState.addBankDetailsData.accountNumber,
            };
            break;
          case 'ifscCode':
            validationResult = {
              error: 'IFSC Code required',
              success: val.length > 0,
            };
            break;
          case 'bankName':
            validationResult = {
              error: 'Bank Name Required',
              success: val.length > 0,
            };
            break;
          default:
            break;
        }
        setBankDetailsState((prev) => ({
          ...prev,
          addBankDetailsErrors: {
            ...prev.addBankDetailsErrors,
            [key]: validationResult,
          },
        }));
        if (!validationResult.success) {
          hasErrors = true;
        }
      }
    );
    if (!hasErrors) {
      try {
        let response;

        if (isEditingDetails) {
          if (bankDetailsState.addBankAccountDrawerOpen) {
            response = await createBankAccountReq({
              params: { sellerWorkspaceId: workspaceId },
              body: {
                id: editId,
                accountHolderName:
                  bankDetailsState.addBankDetailsData.accountHolderName,
                accountNumber:
                  bankDetailsState.addBankDetailsData.accountNumber,
                IFSCCode: bankDetailsState.addBankDetailsData.ifscCode,
                isDefault:
                  bankDetailsState.addBankDetailsData.isDefaultBankAccount,
                bankName: bankDetailsState.addBankDetailsData.bankName,
                workspaceId: workspaceId,
              },
            }).unwrap(); // Ensure we get a resolved promise
          }

          if (bankDetailsState.addUpiIdDrawerOpen) {
            response = await createUpiIdReq({
              body: {
                workspaceId: workspaceId,
                upiId: bankDetailsState.addUpiIdsData.upiId,
                mobileNo: bankDetailsState.addUpiIdsData.phoneNumber,
                upiAccountHolderName:
                  bankDetailsState.addUpiIdsData.upiHolderName,
                isDefault: bankDetailsState.addUpiIdsData.isDefaultUpi,
              },
              params: { sellerWorkspaceId: workspaceId },
            }).unwrap();
          }
        } else {
          if (bankDetailsState.addBankAccountDrawerOpen) {
            response = await createBankAccountReq({
              params: { sellerWorkspaceId: workspaceId },
              body: {
                id: editId,
                accountHolderName:
                  bankDetailsState.addBankDetailsData.accountHolderName,
                accountNumber:
                  bankDetailsState.addBankDetailsData.accountNumber,
                IFSCCode: bankDetailsState.addBankDetailsData.ifscCode,
                isDefault:
                  bankDetailsState.addBankDetailsData.isDefaultBankAccount,
                bankName: bankDetailsState.addBankDetailsData.bankName,
                workspaceId: workspaceId,
              },
            }).unwrap();
          }

          if (bankDetailsState.addUpiIdDrawerOpen) {
            response = await createUpiIdReq({
              body: {
                workspaceId: workspaceId,
                upiId: bankDetailsState.addUpiIdsData.upiId,
                mobileNo: bankDetailsState.addUpiIdsData.phoneNumber,
                upiAccountHolderName:
                  bankDetailsState.addUpiIdsData.upiHolderName,
                isDefault: bankDetailsState.addUpiIdsData.isDefaultUpi,
              },
              params: { sellerWorkspaceId: workspaceId },
            }).unwrap();
          }
        }

        onCloseAddBankDetailsDrawer();
        return response;
      } catch (error) {
        console.error('Error adding bank details:', error);
      }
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

  const handleCfaSelection = (_event: any, newValue: CFAOption[]) => {
    if (newValue.some((option) => option.id === 'all')) {
      // If "Select All" is selected, select all options
      setSelectedCfaOptions(cfaOptions);
    } else {
      // Otherwise, update selection normally
      setSelectedCfaOptions(newValue);
    }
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
    getCFAList();
  }, [getCFAList, workspaceId]);

  useEffect(() => {
    if (cfaResponse.isSuccess) {
      const allOption = { name: "All CFA's", label: "All CFA's", id: 'all' };
      const options = cfaResponse?.data?.cfas.map((cfa) => {
        return {
          name: cfa?.supplierName,
          label: cfa?.supplierName,
          id: cfa?.id,
        };
      });
      const optionsWithAll = [allOption, ...options];
      setCfaOptions(optionsWithAll);
    }
  }, [cfaResponse]);

  useEffect(() => {
    if (isEditingDetails) {
      onDetailsChange({
        addBankAccountDrawerOpen: isBankAccountEdit,
        addUpiIdDrawerOpen: isUpiIdEdit,
        addBankDetailsData: bankAccountsEditDetails,
        addUpiIdsData: upiIdEditingDetails,
      });
    }
  }, [
    isEditingDetails,
    isBankAccountEdit,
    isUpiIdEdit,
    bankAccountsEditDetails,
    upiIdEditingDetails,
    onDetailsChange,
  ]);

  useEffect(() => {
    setBankDetailsState((prev) => {
      const { addBankDetailsErrors, addUpiIdsData } = prev;
      const addBankDetailsData = bankDetailsState.addBankDetailsData;

      return {
        ...prev,
        isAddBankAccountAllowed:
          Boolean(addBankDetailsData.accountHolderName?.trim()) &&
          Boolean(addBankDetailsData.accountNumber?.trim()) &&
          addBankDetailsData.accountNumber ===
            addBankDetailsData.confirmAccountNumber &&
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
    bankDetailsState.addBankDetailsData,
  ]);

  useEffect(() => {
    if (!createBankAccountRes?.isLoading && !createUpiIdRes?.isLoading) {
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
    selectedItem,
    setSelectedItem,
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
    resetState,
    isPaymentAdviseChecked,
    paymentAdviseClick,
    isPaymentRemindersChecked,
    paymentReminderClick,
    cfaOptions,
    selectedCfaOptions,
    handleCfaSelection,
  };
};
