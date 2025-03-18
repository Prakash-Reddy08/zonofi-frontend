import {
  getWorkspaceId,
  PaymentNotificationtype,
  useAppSelector,
  useCreateBankAccountMutation,
  useCreateUpiIdMutation,
  useLazyGetAllLocationsQuery,
  useUploadWorkspaceDocumentsMutation,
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
import { UploadToS3 } from '@zonofi/common';

const addBankDetailsDataInitialState: BankDetails = {
  accountHolderName: '',
  accountNumber: '',
  confirmAccountNumber: '',
  ifscCode: '',
  bankName: '',
  // isDefaultBankAccount: false,
  notificationType: null,
  cfa: {
    name: 'ALL',
    label: 'ALL',
  },
};

const addUpiIdsDataInitialState: UpiIds = {
  qrCodeImage: null,
  upiId: '',
  upiHolderName: '',
  phoneNumber: '',
  // isDefaultUpi: false,
  notificationType: null,
  cfa: {
    name: 'ALL',
    label: 'ALL',
  },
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
  // isDefaultBankAccount: validationResultInitialState,
};

const addUpiIdsErrorsInitialState: AddUpiIdsErrors = {
  qrCodeImage: validationResultInitialState,
  upiId: validationResultInitialState,
  upiHolderName: validationResultInitialState,
  phoneNumber: validationResultInitialState,
  // isDefaultUpi: validationResultInitialState,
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
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  const [bankDetailsState, setBankDetailsState] = useState<BankDetailsState>(
    bankDetailsInitialState
  );
  const [cfaOptions, setCfaOptions] = useState<CFAOption[]>([]);
  const [selectedCfaOption, setSelectedCfaOption] = useState<CFAOption>({
    name: 'All CFAs',
    label: 'ALL',
  });
  const [selectedItem, setSelectedItem] = useState<string>('Bank Account');
  const [isPaymentAdviseChecked, setIsPaymentAdviseChecked] =
    useState<boolean>(false);
  const [isPaymentRemindersChecked, setIsPaymentRemindersChecked] =
    useState<boolean>(false);

  const resetState = () => {
    setBankDetailsState(bankDetailsInitialState);
  };

  const uploadFileToS3 = async (id: string) => {
    try {
      const file = bankDetailsState?.addUpiIdsData?.qrCodeImage;
      const response = await uploadDocument({
        workspaceId: workspaceId,
        documentType: 'upiQR',
        entityId: id,
        mimeType: file?.type,
        subType: 'qrCode',
        sequenceNo: '1',
      }).unwrap();

      await UploadToS3(response?.presignedUrl, {
        uri: file.name?.toString(),
        type: file?.type,
      });

      await createUpiIdReq({
        body: {
          workspaceId: workspaceId,
          id: id,
          docs: response?.presignedUrl, // Single file URL
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };

  useEffect(() => {
    console.log('bankDetailsState: ', bankDetailsState);
  }, [bankDetailsState]);

  const paymentAdviseClick = () => {
    const newPaymentAdviseChecked = !isPaymentAdviseChecked;
    setIsPaymentAdviseChecked(newPaymentAdviseChecked);

    if (bankDetailsState.addBankAccountDrawerOpen) {
      if (newPaymentAdviseChecked && isPaymentRemindersChecked) {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.All
        );
      } else if (newPaymentAdviseChecked) {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.GeneratePaymentNotification
        );
      } else if (isPaymentRemindersChecked) {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.PaymentReminders
        );
      } else {
        handleBankDetailsChange('notificationType', null);
      }
    }

    if (bankDetailsState.addUpiIdDrawerOpen) {
      if (newPaymentAdviseChecked && isPaymentRemindersChecked) {
        handleUpiIdsChange('notificationType', PaymentNotificationtype.All);
      } else if (newPaymentAdviseChecked) {
        handleUpiIdsChange(
          'notificationType',
          PaymentNotificationtype.GeneratePaymentNotification
        );
      } else if (isPaymentRemindersChecked) {
        handleUpiIdsChange(
          'notificationType',
          PaymentNotificationtype.PaymentReminders
        );
      } else {
        handleUpiIdsChange('notificationType', null);
      }
    }
  };

  const paymentReminderClick = () => {
    const newPaymentRemindersChecked = !isPaymentRemindersChecked;
    setIsPaymentRemindersChecked(newPaymentRemindersChecked);

    if (bankDetailsState.addBankAccountDrawerOpen) {
      if (isPaymentAdviseChecked && newPaymentRemindersChecked) {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.All
        );
      } else if (newPaymentRemindersChecked) {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.PaymentReminders
        );
      } else if (isPaymentAdviseChecked) {
        handleBankDetailsChange(
          'notificationType',
          PaymentNotificationtype.GeneratePaymentNotification
        );
      } else {
        handleBankDetailsChange('notificationType', null);
      }
    }

    if (bankDetailsState.addUpiIdDrawerOpen) {
      if (isPaymentAdviseChecked && newPaymentRemindersChecked) {
        handleUpiIdsChange('notificationType', PaymentNotificationtype.All);
      } else if (newPaymentRemindersChecked) {
        handleUpiIdsChange(
          'notificationType',
          PaymentNotificationtype.PaymentReminders
        );
      } else if (isPaymentAdviseChecked) {
        handleUpiIdsChange(
          'notificationType',
          PaymentNotificationtype.GeneratePaymentNotification
        );
      } else {
        handleUpiIdsChange('notificationType', null);
      }
    }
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
    setSelectedItem('Bank Account');
  }, [onDetailsChange]);

  const onAddUpiIdClick = useCallback(() => {
    onDetailsChange({
      addUpiIdDrawerOpen: true,
      addBankAccountDrawerOpen: false,
      isDropdownOpen: false,
    });
    setSelectedItem('UPI ID');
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

  // const validationRules: Record<
  //   keyof BankDetails,
  //   (value: any, state: typeof bankDetailsState) => ValidationResult
  // > = {
  //   accountHolderName: (val) => ({
  //     error: 'Account Holder Name Required',
  //     success: val.length > 0,
  //   }),
  //   accountNumber: (val) => ({
  //     error: 'Account Number Required',
  //     success: val.length > 0,
  //   }),
  //   confirmAccountNumber: (val, state) => ({
  //     error: 'Account Number is not matching',
  //     success: val.length > 0 && val === state.addBankDetailsData.accountNumber,
  //   }),
  //   ifscCode: (val) => ({
  //     error: 'IFSC Code required',
  //     success: val.length > 0,
  //   }),
  //   bankName: (val) => ({
  //     error: 'Bank Name Required',
  //     success: val.length > 0,
  //   }),
  //   notificationType: (val) => ({
  //     error: '',
  //     success: true,
  //   }),
  //   cfa: (val) => ({
  //     error: '',
  //     success: true,
  //   }),
  // };

  const validationRules: Record<
    string,
    (value: any, state: typeof bankDetailsState) => ValidationResult
  > = {
    accountHolderName: (val) => ({
      error: 'Account Holder Name Required',
      success: val.length > 0,
    }),
    accountNumber: (val) => ({
      error: 'Account Number Required',
      success: val.length > 0,
    }),
    confirmAccountNumber: (val, state) => ({
      error: 'Account Number is not matching',
      success: val.length > 0 && val === state.addBankDetailsData.accountNumber,
    }),
    ifscCode: (val) => ({
      error: 'IFSC Code required',
      success: val.length > 0,
    }),
    bankName: (val) => ({
      error: 'Bank Name Required',
      success: val.length > 0,
    }),
    upiId: (val) => ({
      error: 'UPI ID Required',
      success: val.length > 0,
    }),
    upiHolderName: (val) => ({
      error: 'UPI Account Holder Name Required',
      success: val.length > 0,
    }),
    phoneNumber: (val) => ({
      error: 'Phone Number Required',
      success: val.length > 0,
    }),
    qrCodeImage: (_, state) => ({
      error: 'QR Code Image Required',
      success: Boolean(state.addUpiIdsData.qrCodeImage),
    }),
  };

  const handleBankDetailsChange = (field: keyof BankDetails, value: any) => {
    const validationResult = validationRules[field]?.(
      value,
      bankDetailsState
    ) || { error: '', success: true };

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
    const validationResult = validationRules[field]?.(
      value,
      bankDetailsState
    ) || { error: '', success: true };
    setBankDetailsState((prev) => ({
      ...prev,
      addUpiIdsData: {
        ...prev.addUpiIdsData,
        [field]: value,
      },
      addUpiIdsErrors: {
        ...prev.addUpiIdsErrors,
        [field]: validationResult,
      },
    }));
  };

  const onAddBankDetails = async () => {
    let hasErrors = false;
    if (bankDetailsState.addBankAccountDrawerOpen) {
      Object.entries(bankDetailsState.addBankDetailsData).forEach(
        ([key, value]) => {
          const validationResult = validationRules[key]?.(
            value,
            bankDetailsState
          ) || { error: '', success: true };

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
    }
    if (bankDetailsState.addUpiIdDrawerOpen) {
      Object.entries(bankDetailsState.addUpiIdsData).forEach(([key, value]) => {
        const validationResult = validationRules[key]?.(
          value,
          bankDetailsState
        ) || { error: '', success: true };

        setBankDetailsState((prev) => ({
          ...prev,
          addUpiIdsErrors: {
            ...prev.addUpiIdsErrors,
            [key]: validationResult,
          },
        }));
        if (!validationResult.success) {
          hasErrors = true;
        }
      });
    }
    if (!hasErrors) {
      console.log('Upi Click');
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
                // isDefault:
                //   bankDetailsState.addBankDetailsData.isDefaultBankAccount,
                bankName: bankDetailsState.addBankDetailsData.bankName,
                cfaCode: bankDetailsState.addBankDetailsData.cfa.name,
                notificationType:
                  bankDetailsState.addBankDetailsData.notificationType,
                workspaceId: workspaceId,
              },
            }).unwrap(); // Ensure we get a resolved promise
          }

          if (bankDetailsState.addUpiIdDrawerOpen) {
            response = await createUpiIdReq({
              body: {
                id: editId,
                workspaceId: workspaceId,
                upiId: bankDetailsState.addUpiIdsData.upiId,
                mobileNo: bankDetailsState.addUpiIdsData.phoneNumber,
                upiAccountHolderName:
                  bankDetailsState.addUpiIdsData.upiHolderName,
                // isDefault: bankDetailsState.addUpiIdsData.isDefaultUpi,
                cfaCode: bankDetailsState.addBankDetailsData.cfa.name,
                notificationType:
                  bankDetailsState.addBankDetailsData.notificationType,
              },
              params: { sellerWorkspaceId: workspaceId },
            }).unwrap();
          }
        } else {
          if (bankDetailsState.addBankAccountDrawerOpen) {
            response = await createBankAccountReq({
              params: { sellerWorkspaceId: workspaceId },
              body: {
                accountHolderName:
                  bankDetailsState.addBankDetailsData.accountHolderName,
                accountNumber:
                  bankDetailsState.addBankDetailsData.accountNumber,
                IFSCCode: bankDetailsState.addBankDetailsData.ifscCode,
                // isDefault:
                //   bankDetailsState.addBankDetailsData.isDefaultBankAccount,
                bankName: bankDetailsState.addBankDetailsData.bankName,
                cfaCode: bankDetailsState.addBankDetailsData.cfa.name,
                notificationType:
                  bankDetailsState.addBankDetailsData.notificationType,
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
                // isDefault: bankDetailsState.addUpiIdsData.isDefaultUpi,
                cfaCode: bankDetailsState.addBankDetailsData.cfa.name,
                notificationType:
                  bankDetailsState.addBankDetailsData.notificationType,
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

  const dropdownItems = useMemo(
    () => [
      {
        icon: SHARED_SVGS.BankAccount,
        text: 'Bank Account',
        onClick: onAddBankAccountClick,
      },
      {
        icon: SHARED_SVGS.Upi,
        text: 'UPI ID',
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
      const allOption: CFAOption = { name: 'All CFAs', label: 'ALL' };
      const options = cfaResponse?.data?.cfas.map((cfa) => {
        return {
          name: cfa?.fulfillmentLocationCode,
          label: cfa?.supplierName,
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
        addBankDetailsData: { ...bankAccountsEditDetails },
        addUpiIdsData: upiIdEditingDetails,
      });
      if (
        bankAccountsEditDetails.notificationType ===
        PaymentNotificationtype.GeneratePaymentNotification
      ) {
        setIsPaymentAdviseChecked(true);
      }
      if (
        bankAccountsEditDetails.notificationType ===
        PaymentNotificationtype.PaymentReminders
      ) {
        setIsPaymentRemindersChecked(true);
      }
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
      const { addUpiIdsData } = prev;
      const addBankDetailsData = bankDetailsState.addBankDetailsData;

      return {
        ...prev,
        isAddBankAccountAllowed:
          Boolean(addBankDetailsData.accountHolderName?.trim()) &&
          Boolean(addBankDetailsData.accountNumber?.trim()) &&
          addBankDetailsData.accountNumber ===
            addBankDetailsData.confirmAccountNumber &&
          Boolean(addBankDetailsData.ifscCode?.trim()) &&
          Boolean(addBankDetailsData.bankName?.trim()),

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
      uploadFileToS3(createUpiIdRes?.data?.id);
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

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        onAddBankDetails();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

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
    selectedCfaOption,
    setSelectedCfaOption,
  };
};
